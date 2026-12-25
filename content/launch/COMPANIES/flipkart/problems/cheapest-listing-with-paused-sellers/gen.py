import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
out = []
added = 0
def add(s, p):
    global added
    added += 1
    out.append(f"ADD {s} {p}")
if kind == "bigpause":
    for _ in range(q * 2 // 5):
        add(1, rng.randint(1, 1000))
    out.append("PAUSE 1")
    for _ in range(q * 3 // 10):
        add(2, rng.randint(10**6, 10**9))
    while len(out) < q:
        out.append("BUY")
elif kind == "toggle":
    for _ in range(q // 3):
        add(1, rng.randint(1, 10**9))
    add(2, 10**9)
    while len(out) < q:
        out += ["PAUSE 1", "RESUME 1", "BUY"]
elif kind == "reprice":
    for _ in range(q // 4):
        add(rng.randint(1, 3), 10**9)
    n = added
    while len(out) < q:
        out.append(f"PRICE {rng.randint(1, n)} {rng.randint(1, 10**9 if q < 1000 else 9999)}")
        out.append("BUY")
else:
    if kind == "one":
        sellers, high = 1, 5
    elif kind == "two":
        sellers, high = 2, 4
    elif kind == "many":
        sellers, high = 100000, 10**9 if q < 1000 else 99
    elif kind == "equal":
        sellers, high = 3, 1
    else:
        sellers, high = 4, 9
    while len(out) < q:
        r = rng.random()
        if r < 0.36 or not added:
            add(rng.randint(1, sellers), rng.randint(1, high))
        elif r < 0.48:
            out.append(f"PRICE {rng.randint(1, added)} {rng.randint(1, high)}")
        elif r < 0.58:
            out.append(f"PAUSE {rng.randint(1, sellers)}")
        elif r < 0.68:
            out.append(f"RESUME {rng.randint(1, sellers)}")
        else:
            out.append("BUY")
out = out[:q]
if "BUY" not in out:
    out[-1] = "BUY"
print(len(out))
print("\n".join(out))
