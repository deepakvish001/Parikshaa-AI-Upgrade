import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, K0, R0, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    K = K0 if kind == "full" else rng.randint(2, K0)
    R = R0 if kind == "full" else rng.randint(1, R0)
    N = [[0] * R for _ in range(K)]
    for x in range(R):
        size = rng.choice([1, 5, 100, 10 ** 6]) if kind != "full" else rng.choice([10, 1000, 10 ** 9])
        if kind == "even":
            some = rng.sample(range(K), rng.randint(1, K))
            for y in some:
                N[y][x] = size
        elif kind == "fano":
            home = rng.randrange(K)
            rest = rng.randint(1, 20)
            for y in range(K):
                N[y][x] = rest * (K - 1) * 3 if y == home else rest
        else:
            power = rng.choice([1, 3, 10, 40])
            for y in range(K):
                N[y][x] = int(size * rng.random() ** power)
        if kind == "mix" and rng.random() < 0.15:
            for y in range(K):
                N[y][x] = 0
    for y in range(K):
        if not any(N[y]):
            N[y][rng.randrange(R)] = 1
    out.append("%d %d" % (K, R))
    out += [" ".join(map(str, r)) for r in N]
print("\n".join(out))
