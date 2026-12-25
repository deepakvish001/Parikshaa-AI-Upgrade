# Args: seed q [mode]. Prints one test with q commands.
# Modes: random (adds 45%, serves 25%, cancels 20%, counts 10%; amounts up to 10^9), small (the same mix
#        with amounts 1..5: ties everywhere), cancels (many cancels, often of orders already served or
#        cancelled, and many counts), burst (q / 2 adds, then q / 2 serves: the heap is as big as it gets),
#        dead (adds, then cancel most of them, then serves: the heap is full of dead entries at the top),
#        cancelwave (q / 2 adds, q / 4 cancels of different orders deep in the heap, then serves and
#        counts: searching the heap on every cancel is too slow),
#        ties (every amount is the same, with cancels in between: only the order number decides).
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
hi = 5 if mode == "small" else 10**9 if mode in ("random", "dead") else 10**4
cmds = []
placed = 0


def add():
    global placed
    placed += 1
    cmds.append(f"a {rng.randint(1, hi)}")


if mode == "burst":
    for _ in range(q // 2):
        add()
    while len(cmds) < q:
        cmds.append("s")
elif mode == "cancelwave":
    for _ in range(q // 2):
        add()
    for i in rng.sample(range(1, placed + 1), q // 4):
        cmds.append(f"c {i}")
    while len(cmds) < q:
        cmds.append(rng.choice(["s", "n"]))
elif mode == "ties":
    hi = 1
    while len(cmds) < q:
        r = rng.random()
        if placed == 0 or r < 0.5:
            add()
        elif r < 0.75:
            cmds.append("s")
        elif r < 0.95:
            cmds.append(f"c {rng.randint(1, placed)}")
        else:
            cmds.append("n")
elif mode == "dead":
    third = q // 3
    for _ in range(third):
        add()
    ids = list(range(1, placed + 1))
    ids.sort(key=lambda i: -i)
    for i in ids[: third]:
        if len(cmds) >= q - third:
            break
        cmds.append(f"c {rng.randint(1, placed)}")
    while len(cmds) < q:
        cmds.append(rng.choice(["s", "s", "n"]))
else:
    w = {"random": (45, 25, 20, 10), "small": (45, 25, 20, 10), "cancels": (35, 20, 30, 15)}[mode]
    while len(cmds) < q:
        r = rng.randint(1, 100)
        if placed == 0 or r <= w[0]:
            add()
        elif r <= w[0] + w[1]:
            cmds.append("s")
        elif r <= w[0] + w[1] + w[2]:
            cmds.append(f"c {rng.randint(max(1, placed - 20), placed) if rng.random() < 0.5 else rng.randint(1, placed)}")
        else:
            cmds.append("n")
print(q)
print("\n".join(cmds))
