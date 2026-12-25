# Args: seed n q mode. Prints one test: a rake of n coaches and q commands that are always valid
# (D and Q only name coaches in the rake). The last command is always a Q when the rake is not empty.
# Modes: random (D, R and Q mixed on random coaches),
#        deep (long runs of D, sometimes emptying the rake, then long runs of R),
#        ends (D and Q mostly on the first and last coaches of the rake, where a neighbour is 0),
#        anti (the rake stays long; D hits coaches near the front and Q coaches near the back, so a
#              plain array has to shift and search about n cells on every command),
#        adjacent (coaches side by side go to the pit one after another, come back, and Q asks
#              about the coaches around the gap: a link fixed on one side only shows),
#        emptyr (many R commands while the pit line is empty, between single D and R pairs).
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

prv = [i - 1 for i in range(n + 2)]
nxt = [i + 1 for i in range(n + 2)]
present = list(range(1, n + 1))  # coaches in the rake, in no order
where = {x: x - 1 for x in present}
pit = []


def remove_present(x):
    i = where.pop(x)
    last = present.pop()
    if last != x:
        present[i] = last
        where[last] = i


def add_present(x):
    where[x] = len(present)
    present.append(x)


def near(from_front, k):
    x = nxt[0] if from_front else prv[n + 1]
    for _ in range(k):
        y = nxt[x] if from_front else prv[x]
        if y in (0, n + 1):
            break
        x = y
    return x


spot = 1  # a coach in the rake near the latest gap (mode "adjacent")


def pick(kind):
    global spot
    if mode == "adjacent":
        if spot not in where:
            spot = rng.choice(present)
        x = spot
        for _ in range(rng.randint(0, 1 if kind == "D" else 2)):
            y = nxt[x] if rng.random() < 0.5 else prv[x]
            if y not in (0, n + 1):
                x = y
        if kind == "D":
            y = nxt[x] if nxt[x] <= n else prv[x]
            if y >= 1:
                spot = y
        return x
    if mode in ("ends", "anti"):
        if mode == "anti":
            front = kind == "D"
        else:
            front = rng.random() < 0.5
        if mode == "ends" and rng.random() < 0.3:
            return rng.choice(present)
        return near(front, rng.randint(0, 3))
    return rng.choice(present)


cmds = []
for i in range(q):
    last = i == q - 1
    r = rng.random()
    if mode == "deep":
        phase = (i * 6) // q % 2
        op = ("D" if r < 0.75 else "Q") if phase == 0 else ("R" if r < 0.6 else "Q")
    elif mode == "adjacent":
        op = "D" if r < 0.35 else ("R" if r < 0.55 else "Q")
    elif mode == "emptyr":
        op = "D" if r < 0.15 else ("R" if r < 0.6 else "Q")
    elif mode == "anti":
        op = "D" if r < 0.15 else ("R" if r < 0.3 else "Q")
    else:
        op = "D" if r < 0.35 else ("R" if r < 0.6 else "Q")
    if last and present:
        op = "Q"
    if op in ("D", "Q") and not present:
        op = "R"
    if op == "D":
        x = pick("D")
        a, b = prv[x], nxt[x]
        nxt[a] = b
        prv[b] = a
        pit.append(x)
        remove_present(x)
        cmds.append(f"D {x}")
    elif op == "R":
        if pit:
            x = pit.pop()
            nxt[prv[x]] = x
            prv[nxt[x]] = x
            add_present(x)
        cmds.append("R")
    else:
        cmds.append(f"Q {pick('Q')}")
print(n, q)
print("\n".join(cmds))
