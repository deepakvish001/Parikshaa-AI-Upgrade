# Args: seed n T D mode. Prints one test: "n T D" and n shifts "a b" with 0 <= a < b <= T.
# Modes:
#   random  any shifts
#   short   many short shifts with small gaps between them (the window spans several gaps)
#   ends    the big gaps are at the very start and the very end of the night
#   overlap shifts that overlap a lot (merging matters)
#   touch   shifts that touch end to start, and some that are nested
#   nested  one very long shift with many short shifts inside it (merging must keep the larger end)
#   lastgap tiny gaps everywhere and a slightly bigger one, shorter than D, at the very end
#   cluster many small gaps close together beat the single largest gap
import random
import sys

args = sys.stdin.readline().split()
seed, n, T, D = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
D = max(1, min(D, T))
out = []
if mode == "nested":
    out.append((0, T // 2))
    for _ in range(n - 1):
        a = rng.randint(0, T // 2 - 1000)
        out.append((a, a + rng.randint(1, 1000)))
elif mode == "lastgap":
    end = T - D // 2
    step = end // n
    for i in range(n):
        b = end if i == n - 1 else (i + 1) * step - rng.randint(1, 3)
        out.append((i * step, b))
elif mode == "cluster":
    # cover, then a window-long run of small gaps (about 0.8 D free), cover, one gap of 0.6 D, cover
    start, m = T // 4, n - 3
    p = D // m
    out.append((0, start))
    for i in range(m):
        out.append((start + i * p + (4 * p) // 5, start + (i + 1) * p))
    end = start + m * p
    gap = T // 2 + rng.randint(0, 1000)
    out.append((end, gap))
    out.append((gap + (3 * D) // 5, T))
for i in range(n if not out else 0):
    if mode == "short":
        step = max(2, T // max(1, n))
        a = min(T - 1, i * step + rng.randint(0, max(0, step // 3)))
        b = min(T, a + max(1, step - rng.randint(1, max(1, step // 2))))
    elif mode == "ends":
        lo, hi = T // 4, T - T // 4
        a = rng.randint(lo, max(lo, hi - 1))
        b = min(hi, a + rng.randint(1, max(1, (hi - lo) // 5)))
        if b <= a:
            b = a + 1
    elif mode == "overlap":
        a = rng.randint(0, T - 1)
        b = min(T, a + rng.randint(1, max(1, T // 3)))
    elif mode == "touch":
        k = rng.randint(0, 9)
        a = rng.randint(0, T - 1) if k < 3 else (out[-1][1] if out and out[-1][1] < T else rng.randint(0, T - 1))
        b = min(T, a + rng.randint(1, max(1, T // 10)))
    else:
        a = rng.randint(0, T - 1)
        b = min(T, a + rng.randint(1, max(1, T // 20)))
    out.append((a, b))
rng.shuffle(out)
print(n, T, D)
print("\n".join(f"{a} {b}" for a, b in out))
