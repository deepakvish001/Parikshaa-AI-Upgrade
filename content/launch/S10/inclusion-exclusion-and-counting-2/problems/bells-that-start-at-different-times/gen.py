import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, kind = A[0], A[1]
if kind in ("any", "parity", "same", "late", "coprime", "chain"):
    k = rng.randint(1, 6)
    T = rng.randint(1, 300)
    bells = [(rng.randint(1, 20), rng.randint(1, 12)) for _ in range(k)]
    if kind == "parity":
        bells = [(rng.randint(1, 10), rng.choice([2, 4, 6, 8])) for _ in range(k)]
    elif kind == "same":
        b = bells[0]
        bells = [b if rng.random() < 0.6 else (b[0] + rng.randint(0, 3), b[1]) for _ in range(k)]
    elif kind == "late":
        T = rng.randint(1, 30)
        bells = [(rng.randint(T - 3 if T > 3 else 1, T + 3), rng.randint(1, 6)) for _ in range(k)]
    elif kind == "coprime":
        bells = [(rng.randint(1, 50), p) for p in rng.sample([2, 3, 5, 7, 11, 13], k)]
    elif kind == "chain":
        bells = [(rng.randint(1, 8), rng.choice([1, 2, 4, 8, 16])) for _ in range(k)]
else:
    k = 12
    T = 10**12 - rng.randint(0, 1000)
    if kind == "primes":
        ps = rng.sample([907, 911, 919, 929, 937, 941, 947, 953, 967, 971, 977, 983, 991, 997], k)
        bells = [(rng.randint(1, 10**6), p) for p in ps]
    elif kind == "dense":
        bells = [(rng.randint(1, 10**6), rng.randint(2, 30)) for _ in range(k)]
    elif kind == "together":
        bells = [(10**6, rng.randint(500, 1000)) for _ in range(k)]
    elif kind == "clash":
        bells = [(rng.randint(1, 12), 12 * rng.randint(40, 83)) for _ in range(k)]
    else:
        bells = [(rng.randint(1, 10**6), rng.randint(1, 1000)) for _ in range(k)]
print(len(bells), T)
for s, p in bells:
    print(s, p)
