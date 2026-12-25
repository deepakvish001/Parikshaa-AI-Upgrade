import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
al = "abc"
if kind == "random":
    s = [rng.choice(al[:2]) for _ in range(n)]
elif kind in ("planted", "first", "last", "mid"):
    s = [rng.choice(al) for _ in range(n)]
    at = {"planted": rng.randrange(n - k + 1), "first": 0, "last": n - k, "mid": (n - k) // 2}[kind]
    if kind in ("last", "mid") and k > 1:
        lim = at if kind == "last" else n
        for i in range(lim):
            s[i] = "ab"[(i // (k - 1)) % 2]
    s[at:at + k] = ["c"] * k
elif kind == "same":
    s = ["z"] * n
elif kind == "short":
    s = []
    c = 0
    while len(s) < n:
        s += [al[c % 3]] * (k - 1 if k > 1 else 1)
        c += rng.randrange(1, 3)
    s = s[:n]
else:
    s = [rng.choice("abcdefghijklmnopqrstuvwxyz") for _ in range(n)]
print(n, k)
print("".join(s))
