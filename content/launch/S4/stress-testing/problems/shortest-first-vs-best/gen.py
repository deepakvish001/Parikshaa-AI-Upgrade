# Args: seed n mode [C]. Prints one test: n, then n lines "l r" with 0 <= l < r <= 10^9.
# C (default 10^9) is the largest coordinate. The modes:
#   rand    - l random in 0..C-1, length random in 1..max(1, C // 10) (cut at C)
#   short   - l random, length random in 1..max(1, C // 1000): many free gaps
#   trap    - blocks "long, short in the middle, long": the short one overlaps both long ones,
#             so shortest-first takes 1 where the best takes 2; then random noise
#   nested  - 1 long slot over everything, and short slots inside it (catches earliest start first)
#   touch   - chains of slots that end exactly where the next one starts (catches closed ends)
#   cover   - a short slot and a longer one that starts inside it, so the chosen slot that
#             overlaps begins before l (catches checking only the next chosen start)
#   tie     - blocks of 3 slots of the same length, the middle one overlapping both others, so
#             g = 2 per block only when the tie goes to the smaller l (catches ties left in input order)
#   disjoint - n slots that never overlap, so both counts are n
import random
import sys

args = sys.stdin.readline().split()
seed, n, mode = int(args[0]), int(args[1]), args[2]
C = int(args[3]) if len(args) > 3 else 10**9
rng = random.Random(seed)
iv = []


def rand_slot(maxlen):
    l = rng.randint(0, C - 1)
    r = min(C, l + rng.randint(1, max(1, maxlen)))
    return (l, r)


if mode == "rand":
    iv = [rand_slot(C // 10) for _ in range(n)]
elif mode == "short":
    iv = [rand_slot(C // 1000) for _ in range(n)]
elif mode == "trap":
    k = n // 3
    w = max(6, C // max(1, k))
    for b in range(k):
        base = b * w
        a = rng.randint(3, max(3, w // 2))
        iv += [(base, base + a), (base + a - 1, base + a + 1), (base + a, base + min(w, 2 * a))]
    while len(iv) < n:
        iv.append(rand_slot(max(2, w)))
elif mode == "nested":
    iv = [(0, C)]
    while len(iv) < n:
        iv.append(rand_slot(max(1, C // max(1, n))))
elif mode == "touch":
    x = 0
    while len(iv) < n:
        step = rng.randint(1, max(1, 2 * C // max(1, n)))
        if x + step > C:
            x = 0
        iv.append((x, x + step))
        x += step
elif mode == "cover":
    w = max(8, C // max(1, n // 2 + 1))
    b = 0
    while len(iv) < n:
        base = b * w
        if base + w > C:
            iv.append(rand_slot(w))
            continue
        a = rng.randint(2, w // 4)
        iv.append((base, base + a))
        if len(iv) < n:
            iv.append((base + a - 1, base + a - 1 + a + rng.randint(1, w // 4)))
        b += 1
elif mode == "tie":
    k = (n + 2) // 3
    w = C // k
    for b in range(k):
        base, d = b * w, rng.randint(3, w // 3)
        iv += [(base + j * (d - 1), base + j * (d - 1) + d) for j in range(3)]
elif mode == "disjoint":
    w = C // n
    for i in range(n):
        l = i * w + rng.randint(0, max(0, w // 2 - 1))
        iv.append((l, l + rng.randint(1, max(1, w // 2))))
else:
    raise SystemExit("unknown mode " + mode)
iv = iv[:n]
rng.shuffle(iv)
sys.stdout.write(str(n) + "\n" + "".join("%d %d\n" % t for t in iv))
