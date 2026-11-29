# Args: seed n vmax [mode]. Prints one test.
# Modes: random (default), zeros (many days with profit exactly 0), tailrun (the longest profit run ends on the last day),
#        allpos (every day makes a profit), allneg (every day makes a loss),
#        big (every day earns close to vmax and costs little, so the total is huge),
#        ties (profits come from a tiny set, so the best day is often tied).
import random
import sys

args = sys.stdin.readline().split()
seed, n, vmax = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def day(kind):
    if kind == "big":
        return rng.randint(0, vmax // 10), rng.randint(vmax - vmax // 10, vmax)
    if kind == "tie":
        c = rng.randint(2, vmax - 3)
        return c, c + rng.choice([-2, -1, 0, 1, 2, 3, 3])
    c = rng.randint(0, vmax)
    if kind == "pos":
        c = min(c, vmax - 1)
        return c, rng.randint(c + 1, vmax)
    if kind == "zero":
        return c, c
    c = max(c, 1)
    return c, rng.randint(0, c - 1)


def pick(p_pos, p_zero):
    r = rng.random()
    return "pos" if r < p_pos else ("zero" if r < p_pos + p_zero else "neg")


kinds = []
for i in range(n):
    if mode == "zeros":
        kinds.append(pick(0.6, 0.3))
    elif mode == "tailrun":
        if i >= n - max(1, n // 3):
            kinds.append("pos")
        elif i == n - max(1, n // 3) - 1:
            kinds.append("neg")
        else:
            kinds.append(pick(0.4, 0.1))
    elif mode == "allpos":
        kinds.append("pos")
    elif mode == "allneg":
        kinds.append("neg")
    elif mode == "big":
        kinds.append("big")
    elif mode == "ties":
        kinds.append("tie")
    else:
        kinds.append(pick(0.5, 0.15))
days = [day(k) for k in kinds]
print(n)
print(" ".join(str(c) for c, _ in days))
print(" ".join(str(e) for _, e in days))
