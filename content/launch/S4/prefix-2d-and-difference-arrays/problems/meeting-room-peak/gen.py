# Args: seed n T mode. Prints one test: n, then n lines "s e" with 0 <= s < e <= T.
# Every test fits the 900 KB cap: n = 5 * 10^4 lines of at most 15 bytes is 750 KB.
# Modes:
#   random   - s and e uniform in 0..T with s < e
#   short    - every booking lasts 1 to 30 minutes
#   chain    - 2 to 6 "lanes" of back-to-back bookings (one ends at minute x, the next starts at x),
#              so a solution that treats e as inclusive sees too many rooms at every hand-over
#   twin     - half the bookings are the same slot A, the other half the same slot B later on (B may
#              start right where A ends): the peak happens twice and the first minute must win
#   same     - every booking is the same slot
#   nested   - booking j is [j, T - j) (clamped), so the peak is a single middle stretch
#   stairs   - booking j is [j, j + w), a long plateau of equal counts
#   endT     - random starts, every booking ends at minute T
import random
import sys

args = sys.stdin.readline().split()
seed, n, T = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def slot():
    s = rng.randint(0, T - 1)
    return s, rng.randint(s + 1, T)


bs = []
if mode == "short":
    for _ in range(n):
        s = rng.randint(0, T - 1)
        bs.append((s, min(T, s + rng.randint(1, 30))))
elif mode == "chain":
    lanes = min(n, rng.randint(2, 6))
    per = [n // lanes + (1 if i < n % lanes else 0) for i in range(lanes)]
    for c in per:
        a = rng.randint(0, max(0, T // 10))
        span = T - a
        c = min(c, span)
        cuts = sorted(rng.sample(range(a + 1, T), c - 1)) if c > 1 else []
        pts = [a] + cuts + [T]
        bs += [(pts[i], pts[i + 1]) for i in range(len(pts) - 1)]
    while len(bs) < n:
        bs.append(slot())
elif mode == "twin":
    w = rng.randint(1, max(1, T // 4))
    a = rng.randint(0, T // 4)
    b = a + w if rng.random() < 0.5 else rng.randint(a + w, T - w)
    h = n // 2
    bs = [(a, a + w)] * h + [(b, b + w)] * (n - h)
    if n % 2:
        bs[-1] = (b, b + 1) if w > 1 else (b, b + w)
elif mode == "same":
    s, e = slot()
    bs = [(s, e)] * n
elif mode == "nested":
    for j in range(n):
        s = min(j, T - 1)
        bs.append((s, max(s + 1, T - j)))
elif mode == "stairs":
    w = rng.randint(2, max(2, T // 3))
    for j in range(n):
        s = j % (T - w) if T > w else 0
        bs.append((s, min(T, s + w)))
elif mode == "endT":
    for _ in range(n):
        bs.append((rng.randint(0, T - 1), T))
else:
    bs = [slot() for _ in range(n)]
rng.shuffle(bs)
print("\n".join([str(n)] + [f"{s} {e}" for s, e in bs]))
