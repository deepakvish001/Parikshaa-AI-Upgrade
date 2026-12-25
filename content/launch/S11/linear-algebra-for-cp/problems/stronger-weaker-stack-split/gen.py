import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, bits, kind = A[1], A[2], A[3]
hi = (1 << bits) - 1
codes = arr(n, 0, hi)
if kind == "zero-total":
    if n > 1:
        t = 0
        for c in codes[:-1]:
            t ^= c
        codes[-1] = t
    else:
        codes = [0]
elif kind == "equal":
    codes = [codes[0]] * n
elif kind == "few":
    base = arr(3, 0, hi)
    codes = [rng.choice(base) for _ in range(n)]
elif kind == "top-total":
    if n > 1:
        t = 0
        for c in codes[:-1]:
            t ^= c
        codes[-1] = t ^ (1 << (bits - 1))
elif kind == "all-high":
    codes = [c | (1 << (bits - 1)) for c in codes]
elif kind == "powers":
    codes = [1 << rng.randrange(bits) for _ in range(n)]
elif kind == "full":
    codes = [1 << i for i in range(min(n, bits))]
    codes += arr(n - len(codes), 0, hi)
    rng.shuffle(codes)
print(n)
print(*codes)
