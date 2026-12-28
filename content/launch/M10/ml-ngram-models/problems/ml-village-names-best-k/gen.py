import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m0, d0, q0, kind = A[0], A[1], A[2], A[3], A[4], A[5]
heads = ["ram", "sita", "kan", "nag", "rai", "jai", "son", "bada", "chhota", "naya", "gopal", "hari", "lal", "dev", "madho", "shiv", "bel", "imli", "pipal", "tal"]
tails = ["pur", "garh", "gaon", "nagar", "khera", "wadi", "pura", "ganj", "tola", "palli", "kot", "sar"]


def name():
    if kind == "few":
        return "".join(rng.choice("ab") for _ in range(rng.randint(1, 4)))
    if kind == "long":
        return (rng.choice(heads) + rng.choice(heads) + rng.choice(heads) + rng.choice(tails) + rng.choice(tails) + rng.choice(tails))[:20]
    if kind == "wild":
        return "".join(chr(97 + rng.randint(0, 25)) for _ in range(rng.randint(1, 7)))
    if rng.random() < 0.1:
        return "".join(chr(97 + rng.randint(0, 25)) for _ in range(rng.randint(2, 9)))
    return rng.choice(heads) + rng.choice(["", "", "a", "i", "u"]) + rng.choice(tails)


out = [str(t)]
for _ in range(t):
    full = kind in ("full", "long")
    m = m0 if full else rng.randint(1, m0)
    if kind == "none":
        m = 0
    d = d0 if full else rng.randint(1, d0)
    q = q0 if full else rng.randint(1, q0)
    ks = [rng.choice([0.001, 0.01, 0.05, 0.1, 0.25, 0.5, 1, 2, 5, 10, 100, 1000]) if rng.random() < 0.5 else rng.randint(1, 30000) / 10000 for _ in range(q)]
    if kind in ("few", "none") or rng.random() < 0.3:
        ks[rng.randint(0, q - 1)] = 0
    out.append("%d %d %d" % (m, d, q))
    out += [name() for _ in range(m + d)]
    out.append(" ".join("%.4f" % k for k in ks))
print("\n".join(out))
