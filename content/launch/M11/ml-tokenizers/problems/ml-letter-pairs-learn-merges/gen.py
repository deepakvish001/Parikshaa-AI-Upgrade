import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, w, size, letters, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    a = w if kind == "full" else rng.randint(1, w)
    k = 150 if kind == "full" else rng.randint(1, 12)
    names = rng.sample(range(256), letters)
    rows = []
    for _ in range(a):
        n = size if kind == "full" else rng.randint(1, size)
        if kind == "runs":
            word = []
            while len(word) < n:
                word += [rng.choice(names)] * rng.randint(1, 5)
            word = word[:n]
        else:
            word = [names[min(letters - 1, int(rng.expovariate(1.0) * letters / 3))] for _ in range(n)]
        weight = 1 if kind == "tie" else rng.randint(1, 100000) if kind == "full" else rng.randint(1, 6)
        rows.append(" ".join(map(str, [weight, n] + word)))
    out += ["%d %d" % (a, k)] + rows
print("\n".join(out))
