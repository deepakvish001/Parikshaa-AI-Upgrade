import random
import sys

# Args: seed q ids mode
#   mix    random operations
#   days   one punch, then almost only new mornings
#   repeat few ids punching again and again, often at minute 0
#   stale  everyone punches, the sheet is wiped, everyone is asked again
#   crowd  very many different ids, then very many present() calls

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, ids, mode = A[1], A[2], A[3]
pool = [rng.randint(1, 10**6) for _ in range(ids)]
print(q)
if mode == "repeat":
    for i in range(q):
        r = rng.random()
        if i == q - 1:
            print("present")
        elif r < 0.5:
            print("punch", rng.choice(pool), rng.choice([0, 0, 1439, rng.randint(1, 1438)]))
        elif r < 0.8:
            print("when", rng.choice(pool))
        elif r < 0.99:
            print("present")
        else:
            print("newday")
    sys.exit()
if mode == "stale":
    pool[0], pool[-1] = 1, 10**6
    lines = []
    while len(lines) < q:
        lines += [f"punch {x} {rng.randint(0, 1439)}" for x in pool]
        lines += ["present", "newday", "present"]
        lines += [f"when {x}" for x in pool]
        lines += [f"punch {x} {rng.randint(0, 1439)}" for x in pool[::2]]
        lines += [f"when {x}" for x in pool]
        lines += ["present", "newday"]
    print(*lines[:q], sep="\n")
    sys.exit()
if mode == "crowd":
    many = rng.sample(range(1, 10**6 + 1), ids)
    for i in range(q):
        print(f"punch {many[i]} {rng.randint(0, 1439)}" if i < ids else "present")
    sys.exit()
for i in range(q):
    r = rng.random()
    if mode == "days":
        if i == 0:
            print("punch", pool[0], 5)
        else:
            print("newday" if r < 0.9 else "present")
        continue
    if i == q - 1:
        print("present")
    elif r < 0.45:
        print("punch", rng.choice(pool), rng.randint(0, 1439))
    elif r < 0.75:
        print("when", rng.choice(pool))
    elif r < 0.85:
        print("present")
    else:
        print("newday")
