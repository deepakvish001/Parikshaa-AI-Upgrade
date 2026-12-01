# Args: seed q [mode]. Prints one test: q commands F x, B x, f, b, R, Q i (roll numbers x in 1..99999).
# Modes: random (default), turns (many about turns mixed with everything), ask (many questions, some past the end),
#        drain (many leaves, the line is often empty), anti (a long line first, then about turns and a few questions),
#        front (mostly F, so the head wraps round the ring).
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
