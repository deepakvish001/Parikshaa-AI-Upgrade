import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, n, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    m = n if kind in ("big", "freehigh", "deep", "clashfirst", "near") else rng.randint(1, n)
    s = [rng.choice("01") for _ in range(m)]
    p = [rng.choice("01?") for _ in range(m)]
    if kind == "wiped":
        p = [c if rng.random() < 0.3 else "?" for c in p]
    elif kind == "full":
        p = [rng.choice("01") for _ in range(m)]
    elif kind == "fits":
        p = [c if rng.random() < 0.6 else "?" for c in s]
    elif kind in ("near", "clashfirst"):
        p = [c if rng.random() < 0.7 else "?" for c in s]
        i = rng.randint(0, min(m - 1, 3 if kind == "clashfirst" else m - 1))
        p[i] = "1" if s[i] == "0" else "0"
    elif kind == "freehigh":
        p = ["?"] * m
        p[0] = "1" if s[0] == "0" else "0"
    elif kind == "deep":
        # wiped on top, fixed below: both directions leave high up and the distances are huge
        k = m // 2
        p = [rng.choice("01") for _ in range(k)] + ["?"] * (m - k)
        s = s[:k] + [rng.choice("01") for _ in range(m - k)]
    print("".join(s))
    print("".join(p))
