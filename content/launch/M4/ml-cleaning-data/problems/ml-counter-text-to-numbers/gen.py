import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]


def number():
    v = str(rng.choice([rng.randint(0, 99), rng.randint(100, 99999), rng.randint(0, 9999999)]))
    if len(v) > 3 and rng.random() < 0.5:
        v = v[:-3] + "," + v[-3:]
        if len(v) > 6 and rng.random() < 0.6:
            v = v[:-6] + "," + v[-6:]
    if rng.random() < 0.4:
        v += "." + str(rng.randint(0, 999)).zfill(rng.randint(1, 3))[:3]
    return v


def good():
    s = number()
    if rng.random() < 0.2:
        s = "-" + s
    if rng.random() < 0.35:
        s += rng.choice(["", " "]) + rng.choice(["k", "K", "lakh", "Lakh"])
    if rng.random() < 0.4:
        s = rng.choice(["Rs ", "rs. ", "Rs.", "RS"]) + s
    if rng.random() < 0.2:
        s = "(" + rng.choice(["", " "]) + s + ")"
    return s


def odd():
    v = str(rng.randint(1, 99))
    return rng.choice(["", " ", "n/a", "N/A", "NA", "nil", "-", "()", "(", ")", "k", "rs", "lakh", ",", ".", "--" + v, "-", "nan", "inf", "Rs Rs " + v, "-Rs " + v,
                       v + "e2", "1_0" + v, "+" + v, "." + v, v + ".", v + " " + v, v + "/" + v, v + "kk", v + "k lakh", "((" + v + "))", "(" + v, v + ")", "- " + v,
                       "Rs " + v + " only", v + ".5.5", "(-" + v + ")", "(Rs -" + v + "k)", v + "-", "N/A " + v, "Rs (" + v + ")", "(" + v + ")k", "(nil)", "about " + v, ",," + v + ",", "0", "(0)", "Rs. ." + v])


share = {"good": 0.05, "odd": 0.9}.get(kind, 0.4)
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "good") else rng.randint(1, n)
    out.append(str(m))
    for _ in range(m):
        s = odd() if rng.random() < share else good()
        if rng.random() < 0.2:
            s = " " * rng.randint(0, 2) + s + " " * rng.randint(0, 2)
        out.append("|" + s[:24] + "|")
print("\n".join(out))
