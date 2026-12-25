import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind, top = A[1], A[2], A[3]
if kind == "random":
    ks = [rng.randint(1, top) for _ in range(t)]
elif kind == "run":
    ks = list(range(top - t + 1, top + 1))
elif kind == "power":
    ks = []
    while len(ks) < t:
        b = rng.randint(2, 30)
        k = 1
        while k * b <= top and rng.random() < 0.97:
            k *= b
        ks.append(k)
elif kind == "smooth":
    # many small prime factors, so most values share one with K
    ks = []
    for _ in range(t):
        k = 1
        while True:
            q = rng.choice([2, 3, 5, 7, 11, 13])
            if k * q > top:
                break
            k *= q
        ks.append(k)
elif kind == "fib":
    line = [1, 2]
    while line[-1] + line[-2] <= top:
        line.append(line[-1] + line[-2])
    ks = [max(1, min(top, rng.choice(line) + rng.randint(-1, 1))) for _ in range(t)]
else:
    # spread over all lengths of numbers
    ks = [max(1, min(top, int(10 ** rng.uniform(0, len(str(top)) - 1)))) for _ in range(t)]
print(t)
print(*ks)
