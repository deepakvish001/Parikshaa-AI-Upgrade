import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
names = ["scene", "take", "mood", "frames"]
def value():
    if kind == "edge":
        return rng.choice([0, 1, -1, 127, 128, -128, -129, 255, 256, 65535, 65536, 4294967295, 4294967296, -4294967297, 10000000000, -10000000000])
    if kind == "small":
        return rng.randint(-3, 6)
    return rng.randint(-100000, 100000)
print(n, q)
held = False
for _ in range(q):
    op = rng.choice(["SET", "SET", "SET", "POKE", "SHOW", "BYTES", "HOLD", "HELD", "LIST"])
    if kind == "bytes" and rng.random() < 0.4:
        op = rng.choice(["POKE", "BYTES", "SHOW"])
    if op == "HELD" and not held:
        op = "HOLD"
    i = rng.randint(0, n - 1) if kind != "one" else 0
    if op == "SET":
        name = rng.choice(names if rng.random() < 0.9 else ["iso", "lens", "toString"])
        print("SET", i, name, value())
    elif op == "POKE":
        print("POKE", 8 * i + rng.randint(0, 7), rng.choice([0, 1, 127, 128, 255, rng.randint(0, 255)]))
    elif op in ("SHOW", "BYTES"):
        print(op, i)
    elif op == "HOLD":
        print("HOLD", i)
        held = True
    else:
        print(op)
