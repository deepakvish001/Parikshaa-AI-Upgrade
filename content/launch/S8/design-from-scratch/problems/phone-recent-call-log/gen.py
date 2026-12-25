import random
import sys

# Args: seed q k mode
#   small / big  random operations with small or large numbers
#   fill         only add, so the full log keeps throwing out the oldest
#   read         a long log, then at() deep inside it mixed with drops
#   drain        fill past the room, empty completely, and start again
#   beyond       half-empty log asked for places it does not have

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, k, mode = A[1], A[2], A[3]
print(q, k)
top = 9 if mode in ("small", "fill") else 10**9
if mode == "read":
    half = q // 2
    for i in range(q):
        r = rng.random()
        if i < half:
            print("add", rng.randint(1, 10**9))
        elif r < 0.7:
            print("at", rng.randint(1, min(10**5, k, half)))
        elif r < 0.85:
            print("drop")
        else:
            print("add", rng.randint(1, 10**9))
    sys.exit()
if mode == "drain":
    lines = []
    while len(lines) < q:
        added = rng.randint(1, 2 * k + 1)
        lines += [f"add {rng.randint(1, 10**9)}" for _ in range(added)]
        for d in range(min(added, k) + 2):
            lines += [f"at {rng.randint(1, k)}", "drop"]
        lines += ["at 1", f"add {rng.randint(1, 10**9)}", "at 1", "at 2", "drop", "drop"]
    print(*lines[:q], sep="\n")
    sys.exit()
if mode == "beyond":
    for i in range(q):
        r = rng.random()
        if i == q - 1:
            print("at", k)
        elif r < 0.3:
            print("add", rng.randint(1, 99))
        elif r < 0.65:
            print("drop")
        else:
            print("at", rng.randint(1, k + 1))
    sys.exit()
for i in range(q):
    r = rng.random()
    if i == q - 1:
        print("at", 1)
    elif mode == "fill":
        print("add", rng.randint(1, top))
    elif r < 0.55:
        print("add", rng.randint(1, top))
    elif r < 0.85:
        print("at", rng.randint(1, min(10**5, k + 1)))
    else:
        print("drop")
