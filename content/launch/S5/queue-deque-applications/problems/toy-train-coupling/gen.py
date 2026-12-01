# Args: seed q [mode]. Prints one test: q commands on the toy train. Every coach number is attached at most once.
# Modes: random (default), front (most attaches at the engine end), drain (many detaches, often EMPTY),
#        ask (many P queries: attached, detached and never seen coaches), grow (attaches and queries only, a long train).
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
ids = list(range(1, 100001))
rng.shuffle(ids)
nxt = 0
train = []  # only for choosing queries; a list is fine for the generator's sizes in small modes
attached = set()
gone = []
w = {"random": (3, 3, 2, 2, 3), "front": (6, 1, 1, 1, 3), "drain": (2, 2, 4, 4, 2), "ask": (2, 2, 1, 1, 8),
     "grow": (4, 4, 0, 0, 4)}[mode]
cmds = []
for i in range(q):
    if i == q - 1 and not any(c[0] in "fbP" for c in cmds[-1:]):
        r = sum(w[:4]) + 0.5  # make sure the last command prints something
    else:
        r = rng.random() * sum(w)
    if r < w[0] + w[1] and nxt < len(ids):
        x = ids[nxt]
        nxt += 1
        attached.add(x)
        cmds.append(("F" if r < w[0] else "B") + f" {x}")
    elif r < w[0] + w[1] + w[2] + w[3]:
        cmds.append("f" if r < w[0] + w[1] + w[2] else "b")
    else:
        pick = rng.random()
        if attached and pick < 0.7:
            x = rng.choice(tuple(attached)) if len(attached) < 50 else ids[rng.randrange(max(1, nxt))]
        elif nxt > 0 and pick < 0.9:
            x = ids[rng.randrange(nxt)]
        else:
            x = rng.randint(1, 100000)
        cmds.append(f"P {x}")
print(q)
print("\n".join(cmds))
