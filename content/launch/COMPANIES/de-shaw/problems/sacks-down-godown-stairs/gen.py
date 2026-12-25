import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, v, kind = A[1], A[2], A[3], A[4]
a = [rng.randint(0, v) for _ in range(n)]
if kind == "zero":
    a = [0] * n
elif kind == "equal":
    a = [v] * n
elif kind == "floor":
    a = [v if i < k else 0 for i in range(n)]
elif kind == "lose" or kind == "onemore":
    odd = [i for i in range(n) if (i // k) % 2 == 1]
    if odd:
        last = odd[-1]
        x = 0
        for i in odd[:-1]:
            x ^= a[i]
        if x > 10**9:
            for i in odd:
                a[i] = 0
            x = 0
        a[last] = x
        if kind == "onemore":
            a[last] = x + 1 if x < 10**9 else x - 1
elif kind == "bigodd":
    a = [v if (i // k) % 2 == 1 else 0 for i in range(n)]
    a[min(k, n - 1)] = max(0, v - 1)
elif kind == "bigeven":
    a = [max(0, v - rng.randint(0, 3)) if (i // k) % 2 == 0 else rng.randint(0, 3) for i in range(n)]
print(n, k)
print(*a)
