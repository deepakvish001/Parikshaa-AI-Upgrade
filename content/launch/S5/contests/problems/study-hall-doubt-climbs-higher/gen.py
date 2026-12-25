import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "random":
    m = arr(n, 1, 10**9)
elif kind == "small":
    m = arr(n, 1, 8)
elif kind == "few":
    m = arr(n, 1, 3)
elif kind == "equal":
    m = [rng.randint(1, 10**9)] * n
elif kind == "inc":
    m = [10**9 - n + i for i in range(1, n + 1)]
elif kind == "dec":
    m = [10**9 - i for i in range(n)]
elif kind == "valley":
    m = [10**9 - min(i, n - 1 - i) for i in range(n)]
    m.reverse()
    m = [abs(2 * i - n + 1) + 1 for i in range(n)]
elif kind == "mountain":
    m = [n - abs(2 * i - n + 1) + 1 for i in range(n)]
elif kind == "zigzag":
    m = [i + 1 if i % 2 == 0 else 1 for i in range(n)]
elif kind == "pairs":
    m = [i // 2 + 1 for i in range(n)]
else:
    m = [rng.randint(1, 5) for _ in range(n)]
    m[0] = 9
    m[-1] = 9
print(n)
print(*m)
