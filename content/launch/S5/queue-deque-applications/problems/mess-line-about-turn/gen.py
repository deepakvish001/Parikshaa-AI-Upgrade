# Args: seed q [mode]. Prints one test: q commands F x, B x, f, b, R, Q i (roll numbers x in 1..99999).
# Modes: random (default), turns (many about turns mixed with everything), ask (many questions, some past the end),
#        drain (many leaves, the line is often empty), anti (a long line first, then about turns and a few questions),
#        front (mostly F, so the head wraps round the ring).
# More modes: edgeq (Q at 1, size and size + 1 after R), bounce (0 to 2 students, many leaves on an
# empty line), conveyor (a short line walking round the ring).
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
w = {"random": (3, 3, 2, 2, 1, 3), "turns": (3, 3, 2, 2, 4, 3), "ask": (3, 3, 1, 1, 2, 8),
     "drain": (2, 2, 4, 4, 2, 2), "front": (7, 1, 1, 2, 1, 2)}
size = 0
cmds = []
if mode in ("edgeq", "bounce", "conveyor"):
    num = lambda: rng.randint(1, 99999)
    if mode == "edgeq":
        # questions exactly at the first, last and one-past-last place, straight after about turns
        size = 0
        while len(cmds) < q:
            if size < 2 or rng.random() < 0.2:
                cmds.append(f"{rng.choice('FB')} {num()}")
                size += 1
            elif rng.random() < 0.15:
                cmds.append(rng.choice("fb"))
                size -= 1
            else:
                cmds += ["R", f"Q {rng.choice((1, size, size + 1))}"]
    elif mode == "bounce":
        # the line has 0 to 2 students: leaves on an empty line must change nothing
        while len(cmds) < q:
            cmds += [rng.choice("fb"), rng.choice("fb"), "R", f"{rng.choice('FB')} {num()}",
                     f"Q {rng.randint(1, 2)}", "R", f"{rng.choice('FB')} {num()}", "Q 1", "Q 2", "Q 3",
                     rng.choice("fb"), "R", rng.choice("fb")]
    else:
        # a short line that moves round the ring for a long time, one way and then the other
        cmds = [f"B {num()}" for _ in range(7)]
        while len(cmds) < q:
            cmds += [f"B {num()}", "f", f"Q {rng.randint(1, 7)}"]
            if rng.random() < 0.05:
                cmds.append("R")
    cmds = cmds[:q]
    print(len(cmds))
    print("\n".join(cmds))
    sys.exit()
for k in range(q):
    if mode == "anti":
        if k < q // 2:
            c = rng.choice("FB")
        else:
            c = "R" if rng.random() < 0.95 else "Q"
    else:
        ws = w[mode]
        r = rng.random() * sum(ws)
        c = "FBfbRQ"[0]
        acc = 0
        for ch, wt in zip("FBfbRQ", ws):
            acc += wt
            if r < acc:
                c = ch
                break
    if c in "FB":
        # anti tests use one-digit roll numbers so that 200000 commands stay small
        cmds.append(f"{c} {rng.randint(1, 9) if mode == 'anti' else rng.randint(1, 99999)}")
        size += 1
    elif c in "fb":
        cmds.append(c)
        size = max(0, size - 1)
    elif c == "R":
        cmds.append("R")
    else:
        r = rng.random()
        if r < 0.1:
            i = rng.randint(1, 10**9)
        elif r < 0.25:
            i = size + rng.randint(0, 2)
        else:
            i = rng.randint(1, max(1, size))
        cmds.append(f"Q {max(1, i)}")
print(q)
print("\n".join(cmds))
