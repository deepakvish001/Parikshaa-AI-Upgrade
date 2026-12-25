# Args: seed q maxv maxc mode. A push puts 1..maxc rotis. Prints one test: q commands. Every test has at least one serve.
# Modes:
#   random  any mix of commands
#   grow    a tall plate first, then many big pours and serves (slow when adding one by one)
#   deep    pours that reach far deeper than the plate (k larger than the plate)
#   empty   the plate is often empty: serves print -1, pours do nothing
#   big     huge pours on a few rotis: the ghee passes 2^31
#   carry   rounds of pushes and pours at many heights, then long runs of serves (each note
#           must be passed down to the roti below)
#   shallow a tall plate, then small pours that reach only the bottom rotis, then the plate is
#           emptied (pouring from the top instead goes wrong)
#   stale   the plate is emptied again and again, with pours on the empty plate, then refilled
#           (no old note may stay behind)
import random
import sys

args = sys.stdin.readline().split()
seed, q, maxv, maxc = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
cmds = []
size = 0
if mode in ("carry", "shallow", "stale"):
    def push(c):
        global size
        cmds.append(f"1 {rng.randint(1, maxv)} {c}")
        size += c

    def serve():
        global size
        cmds.append("2")
        size = max(0, size - 1)

    def pour(k):
        cmds.append(f"3 {min(k, 10**7)} {rng.randint(1, maxv)}")

    while len(cmds) < q - 1:
        if mode == "carry":
            for _ in range(20):
                push(rng.randint(1, min(3, maxc)))
                pour(rng.randint(1, size))
            for _ in range(rng.randint(20, 60)):
                serve()
        elif mode == "shallow":
            for _ in range(30):
                push(rng.randint(1, min(4, maxc)))
            for _ in range(20):
                pour(rng.randint(1, max(1, size // 4)))
            while size:
                serve()
        else:
            for _ in range(rng.randint(1, 4)):
                push(rng.randint(1, min(3, maxc)))
            pour(10**7)
            while size:
                serve()
            pour(rng.randint(1, 10))
            serve()
            push(1)
            serve()
    cmds = cmds[: q - 1] + ["2"]
for i in range(q if not cmds else 0):
    if i == q - 1:
        cmds.append("2")
        break
    if mode == "grow":
        if i < q // 2:
            c = 1
        else:
            c = 3 if i % 2 == 0 else 2
    elif mode == "empty":
        c = rng.choice([1, 2, 2, 2, 3])
    elif mode == "big":
        c = 1 if i < 20 else (3 if rng.random() < 0.9 else 2)
    else:
        c = rng.choice([1, 1, 2, 3])
    if c == 1:
        c = maxc if mode == "grow" else rng.randint(1, maxc)
        cmds.append(f"1 {rng.randint(1, maxv)} {c}")
        size += c
    elif c == 2:
        cmds.append("2")
        size = max(0, size - 1)
    else:
        if mode in ("grow", "big"):
            k = max(1, size - rng.randint(0, 3))
        elif mode == "deep":
            k = rng.randint(size + 1, size + 10)
        else:
            k = rng.randint(1, max(1, size + 2))
        v = maxv if mode == "big" else rng.randint(1, maxv)
        cmds.append(f"3 {min(k, 10**7)} {v}")
print(q)
print("\n".join(cmds))
