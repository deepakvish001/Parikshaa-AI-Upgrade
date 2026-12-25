import random
import sys

# Args: seed n m models top mode. mode 0: random range; 1: wide range; 2: lo == hi on a
# few prices (both ends count); 3: one model and every pair fits (count past 32 bits);
# 4: covers and guards share only some models; 5: one model, lo and hi one apart.
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, models, top, wide = A[1], A[2], A[3], A[4], A[5]
if wide >= 2:
    cm, gm = arr(n, 1, models), arr(m, 1, models)
    cp, gp = arr(n, 1, top), arr(m, 1, top)
    lo = hi = top + 1
    if wide == 3:
        lo, hi, cm, gm = 1, 20000, [7] * n, [7] * m
    if wide == 4:
        lo, hi = 2, 2 * top
        cm = [2 * rng.randint(1, models) for _ in range(n)]
        gm = [3 * rng.randint(1, models * 2 // 3) for _ in range(m)]
    if wide == 5:
        lo, hi = top, top + 1
    print(n, m, lo, hi)
    for row in (cm, cp, gm, gp):
        print(*row)
    sys.exit()
if wide:
    lo, hi = 1, 2 * top
else:
    lo, hi = sorted((rng.randint(2, 2 * top), rng.randint(2, 2 * top)))
print(n, m, lo, hi)
print(*arr(n, 1, models))
print(*arr(n, 1, top))
print(*arr(m, 1, models))
print(*arr(m, 1, top))
