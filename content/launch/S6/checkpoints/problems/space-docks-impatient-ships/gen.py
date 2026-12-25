import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, w, gap, dur = A[1], A[2], A[3], A[4], A[5]
print(n, k, w)
a = 0
for i in range(n):
    a += rng.randint(0, gap)
    print(min(a, 10**6), rng.randint(max(1, dur // 2), dur))
