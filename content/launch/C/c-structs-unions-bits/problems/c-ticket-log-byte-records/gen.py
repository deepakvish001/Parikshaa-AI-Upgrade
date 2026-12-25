import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, q, kind = A[1], A[2], A[3]
letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
def one():
    pnr = rng.randint(0, 4294967295)
    seat = rng.randint(0, 65535)
    fare = rng.randint(-5000, 5000)
    if kind == "max":
        pnr, seat, fare = 4294967295, 65535, rng.choice([999000000, -999000000])
    elif kind == "zero":
        pnr, seat, fare = 0, 0, 0
    elif kind == "wide":
        fare = rng.randint(-990000000, 990000000)
    elif kind == "neg":
        fare = -rng.randint(1, 100000)
    raw = rng.choice(letters).encode() + pnr.to_bytes(4, "big") + seat.to_bytes(2, "big") + rng.choice(letters).encode() + fare.to_bytes(4, "big", signed=True)
    return raw.hex()
print(k)
print("".join(one() for _ in range(k)))
print(q)
cap = 1000000 if kind in ("wide", "max", "big") else 100
used = {}
for _ in range(q):
    i = 1 if kind == "same" else rng.randint(1, k)
    d = rng.randint(-cap, cap) if kind != "max" else rng.choice([-1, 1]) * 4000
    if kind == "same":
        d = rng.randint(-100, 100)
    print(i, d)
