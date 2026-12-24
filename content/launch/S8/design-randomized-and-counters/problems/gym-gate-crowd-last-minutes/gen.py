import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, window, top, gap, mode = A[1], A[2], A[3], A[4], A[5]
print(window, q)
t = 1
for i in range(q):
    t = min(10**9, t + rng.randint(0, gap))
    if mode == "mix":
        e = rng.random() < 0.6
    else:
        e = i < q // 2
    if i == q - 1:
        e = False
    if e:
        print("E", t, rng.randint(max(1, top // 2), top))
    else:
        print("R", t)
