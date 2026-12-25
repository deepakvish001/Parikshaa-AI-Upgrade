# Args: seed q maxk [mode]. Prints one test: q commands "+ k" / "- k" (a removal never exceeds the size).
# Modes: random (default), grow (mostly adds), wave (a big add, then removals of almost everything, again),
#        edge (fill to a power of two, then +1 / -1 again and again around it),
#        drain (adds, then many small removals down to 0), mixed,
#        empty (a small group arrives, then all thalis leave: the rack shrinks back to 1 slot each time).
import random
import sys

args = sys.stdin.readline().split()
seed, q, maxk = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
cmds = []
size = 0


def add(k):
    global size
    cmds.append("+ %d" % k)
    size += k


def rem(k):
    global size
    cmds.append("- %d" % k)
    size -= k


while len(cmds) < q:
    m = mode
    if m == "mixed":
        m = rng.choice(["random", "grow", "wave", "edge", "drain"])
    left = q - len(cmds)
    if m == "empty":
        add(rng.randint(1, maxk))
        if len(cmds) < q:
            rem(size)
        continue
    if m == "edge":
        p = 1
        while p * 2 <= maxk:
            p *= 2
        if size < p:
            add(p - size) if p - size <= maxk else add(maxk)
        else:
            for i in range(max(1, min(left, rng.randint(2, 20)))):
                if i % 2 == 0:
                    add(1)
                else:
                    rem(1)
        continue
    if m == "wave":
        add(rng.randint(1, maxk))
        if len(cmds) < q and size > 1:
            rem(min(maxk, size - rng.randint(0, 2) if size > 2 else size))
        continue
    if m == "drain":
        if size == 0 or rng.random() < 0.1:
            add(rng.randint(1, maxk))
        else:
            rem(rng.randint(1, max(1, min(size, maxk // 50 + 1))))
        continue
    p_add = 0.8 if m == "grow" else 0.55
    if size == 0 or rng.random() < p_add:
        add(rng.randint(1, maxk))
    else:
        rem(rng.randint(1, min(size, maxk)))
cmds = cmds[:q]
print(len(cmds))
print("\n".join(cmds))
