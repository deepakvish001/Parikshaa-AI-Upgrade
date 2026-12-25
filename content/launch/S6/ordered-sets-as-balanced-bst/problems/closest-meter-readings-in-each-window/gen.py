import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed n k maxreading, or: seed mode (equal|rising|two|leave|pairs|whole)
if isinstance(A[1], str):
    mode, n = A[1], 60000
    if mode == "equal":
        k, a = n // 2, [123456789] * n
        for i in rng.sample(range(n), 5):
            a[i] += 1
    elif mode == "rising":
        k, a, x = n // 2, [], 0
        for _ in range(n):
            x += rng.randint(1, 15000)
            a.append(x)
    elif mode == "two":  # only the two extreme values
        k, a = 1000, [rng.choice((0, 10**9)) for _ in range(n)]
    elif mode == "leave":  # one close pair now and then, which soon leaves
        k = 200
        a = [10**9 - i * 10000 - rng.randrange(100) for i in range(n)]
        for i in range(500, n - 3, 700):
            a[i + 2] = a[i] + rng.randrange(3)
    elif mode == "pairs":  # groups of two
        k, a = 2, [rng.randint(0, 50) for _ in range(n)]
    else:  # whole: one group only
        k, a = n, [rng.randint(0, 10**9) for _ in range(n)]
    print(n, k)
    print(*a)
    sys.exit()


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, hi = A[1], A[2], A[3]
print(n, k)
print(*arr(n, 0, hi))
