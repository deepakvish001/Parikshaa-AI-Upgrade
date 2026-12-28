import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, dmax, kind = A[0], A[1], A[2], A[3], A[4]
pool = ["Asha", "Ravi", "Meena", "Kabir", "Zoya", "Imran", "Tara", "Dev", "Nila", "Omkar", "Farah", "Jatin"]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "square") else rng.randint(1, n)
    d = dmax if kind in ("full", "square") else rng.randint(1, dmax)
    if kind == "square":
        d = m
    out.append("%d %d %d" % (m, d, rng.randint(0, 10 ** 9)))
    for i in range(m):
        name = "Asha" if kind == "same" else rng.choice(pool) if kind != "full" else rng.choice(pool)[:3] + "abcdefghij"[i % 10] + "klmnopqrst"[i // 10 % 10] + "uvwxyzabcd"[i // 100 % 10]
        out.append(name + " " + " ".join(str(rng.randint(0, 100)) for _ in range(d)))
print("\n".join(out))
