import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
k = min(k, 5000)
if kind == "same":
    s = [rng.randint(1, 10**6)] * n
elif kind == "few":
    s = sorted(rng.randint(1, 4) for _ in range(n))
elif kind == "small":
    s = sorted(rng.randint(1, 30) for _ in range(n))
else:
    s = sorted(rng.randint(1, 10**6) for _ in range(n))
a = list(s)
if kind == "blockrev":
    for i in range(0, n, k + 1):
        a[i:i + k + 1] = a[i:i + k + 1][::-1]
elif kind == "front":
    for i in range(0, n, k + 1):
        seg = a[i:i + k + 1]
        a[i:i + k + 1] = seg[-1:] + seg[:-1]
elif kind == "shift":
    head = k // 2 + 1
    a[:head] = a[:head][::-1]
    for i in range(head, n, k + 1):
        a[i:i + k + 1] = a[i:i + k + 1][::-1]
elif kind != "sorted":
    for i in range(0, n, k + 1):
        seg = a[i:i + k + 1]
        rng.shuffle(seg)
        a[i:i + k + 1] = seg
print(n, k)
print(*a)
