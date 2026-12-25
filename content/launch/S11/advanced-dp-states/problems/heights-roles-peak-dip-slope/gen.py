import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind in ("small", "free", "fit", "slope"):
    n = rng.randint(1, 8)
else:
    n = 3000


def real(order):
    out = ["?"] * n
    line = [0] + order + [0]
    for i in range(1, n + 1):
        a, x, b = line[i - 1], line[i], line[i + 1]
        out[x - 1] = "V" if a > x and b > x else "P" if a < x and b < x else "S"
    return out


if kind == "small":
    s = [rng.choice("PVS?") for _ in range(n)]
    s[-1] = rng.choice("P?")
elif kind == "free" or kind == "allfree":
    s = ["?"] * n
elif kind == "slope":
    s = ["S"] * (n - 1) + ["P"]
elif kind in ("fit", "fitmax", "mostly"):
    s = real(rng.sample(range(1, n + 1), n))
    share = 0.9 if kind == "mostly" else 0.4
    s = [c if rng.random() > share else "?" for c in s]
elif kind == "halves":
    s = ["V"] * (n // 2 - 1) + ["?"] * 2 + ["P"] * (n - n // 2 - 1)
elif kind == "alt":
    s = ["V", "P"] * (n // 2)
    s = s[:n - 1] + ["P"]
elif kind == "bad":
    s = ["P"] + ["?"] * (n - 1)
    s[-1] = "V"
else:
    s = [rng.choice("??????SVP") for _ in range(n - 1)] + ["?"]
print(n)
print("".join(s))
