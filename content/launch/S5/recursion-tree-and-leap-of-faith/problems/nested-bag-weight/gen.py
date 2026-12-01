# Args: seed t bags maxdepth wmax [mode]. Prints one test: t lines, each one bag string.
# Modes:
#   random (default): each line a random tree of bags / 2 .. bags bags, nesting depth at most maxdepth,
#                     weights 1..wmax; about half the new bags go inside the last bag, so trees get deep.
#   chain: each line a chain of exactly bags bags (depth bags), weights 1..wmax.
#   wide: each line one outer bag with bags - 1 bags directly inside it.
#   heavy: each line a chain of maxdepth bags of weight wmax, and the other bags (weight wmax) all
#          inside the bag at depth maxdepth - 1, so they sit at depth maxdepth: the biggest pay.
#   small: weights 1..9 only (one digit).
# The total length of all lines is checked to be at most 5 * 10^5.
import random
import sys

args = sys.stdin.readline().split()
seed, t, bags, maxdepth, wmax = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)


def weight():
    return rng.randint(1, 9) if mode == "small" else rng.randint(1, wmax)


def build(count):
    """Return (weights, children) of a tree with count bags; bag 0 is the outer bag."""
    weights = [weight()]
    children = [[]]
    depth = [1]
    for i in range(1, count):
        if mode == "chain":
            p = i - 1
        elif mode == "wide":
            p = 0
        elif mode == "heavy":
            p = i - 1 if i < maxdepth else maxdepth - 2
        else:
            p = i - 1 if rng.random() < 0.5 else rng.randrange(i)
            while depth[p] >= maxdepth:
                p = rng.randrange(i)
        weights.append(wmax if mode == "heavy" else weight())
        if mode == "heavy":
            weights[0] = wmax
        children.append([])
        children[p].append(i)
        depth.append(depth[p] + 1)
        assert depth[-1] <= maxdepth
    return weights, children


def text(weights, children):
    out = []
    stack = [(0, 0)]  # (bag, index of the next child to open)
    out.append("(" + str(weights[0]))
    while stack:
        b, k = stack.pop()
        if k < len(children[b]):
            stack.append((b, k + 1))
            c = children[b][k]
            out.append("(" + str(weights[c]))
            stack.append((c, 0))
        else:
            out.append(")")
    return "".join(out)


lines = [str(t)]
total = 0
for _ in range(t):
    count = bags if mode in ("chain", "wide", "heavy") else rng.randint(max(1, bags // 2), bags)
    s = text(*build(count))
    total += len(s)
    lines.append(s)
assert total <= 5 * 10**5, total
print("\n".join(lines))
