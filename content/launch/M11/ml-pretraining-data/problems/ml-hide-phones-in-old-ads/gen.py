import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, kmax, kind = A[0], A[1], A[2], A[3]
LET = "abcdefghijklmnopqrstuvwxyz"
DIG = "0123456789"


def w(lo=1, hi=8):
    return "".join(rng.choice(LET) for _ in range(rng.randint(lo, hi)))


def digits(n, first=None):
    return (first if first is not None else rng.choice(DIG)) + "".join(rng.choice(DIG) for _ in range(n - 1))


def phone():
    return digits(10, rng.choice("6789"))


def near_phone():
    r = rng.randint(0, 5)
    if r == 0:
        return digits(rng.choice([9, 11, 12, 13]), rng.choice("6789"))
    if r == 1:
        return digits(10, rng.choice("012345"))
    if r == 2:
        return "+" + digits(12, rng.choice("12345678"))
    if r == 3:
        return "+91" + digits(10, rng.choice("012345"))
    if r == 4:
        return "91" + phone()
    return "+91" + digits(rng.choice([9, 11]), rng.choice("6789"))


def email():
    user = w(1, 5) + rng.choice(["", ".", "_", "-", "9"]) + rng.choice(["", w(1, 3), digits(2)])
    return user + "@" + ".".join(w(2, 5) for _ in range(rng.randint(2, 3)))


def bad_email():
    r = rng.randint(0, 5)
    if r == 0:
        return w(2, 4) + "@" + w(2, 4) + "@" + w(2, 3) + ".in"
    if r == 1:
        return w(2, 4) + "@" + w(2, 6)
    if r == 2:
        return w(2, 4) + "@" + w(2, 4) + "..in"
    if r == 3:
        return w(2, 4) + "@" + w(2, 3) + "_" + w(2, 3) + ".com"
    if r == 4:
        return "@" + w(2, 4) + ".in"
    return w(2, 4) + "@." + w(2, 4)


def token():
    if kind == "clean":
        r = rng.random()
        return w() if r < 0.7 else digits(rng.randint(1, 6))
    r = rng.random()
    if r < 0.35:
        x = w()
    elif r < 0.5:
        x = phone()
    elif r < 0.55:
        x = "+91" + phone()
    elif r < 0.7:
        x = near_phone()
    elif r < 0.82:
        x = email()
    elif r < 0.92:
        x = bad_email()
    else:
        x = digits(rng.randint(1, 14))
    if kind == "dense" and rng.random() < 0.3:
        x = rng.choice(["(", "ph:", "Tel", "/", "no."]) + x
    if rng.random() < 0.25:
        x += rng.choice([".", ",", "...", ")", ";", "/" + phone()])
    return x


out = [str(t)]
for _ in range(t):
    k = rng.randint(1, kmax)
    out.append(str(k))
    for _ in range(k):
        parts = [token() for _ in range(rng.randint(1, 8))]
        s = parts[0]
        for p in parts[1:]:
            s += ("" if kind == "dense" and rng.random() < 0.2 else " ") + p
        out.append(s[:300].strip())
print("\n".join(out))
