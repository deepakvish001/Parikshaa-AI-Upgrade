import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def parents(n, kind="random"):
    # parent of node 2..n (node 1 is the root), every parent smaller than its child
    if kind == "path":
        return list(range(1, n))
    if kind == "star":
        return [1] * (n - 1)
    if kind == "binary":
        return [i // 2 for i in range(2, n + 1)]
    if kind == "deep":
        return [rng.randint(max(1, i - 3), i - 1) for i in range(2, n + 1)]
    return [rng.randint(1, i - 1) for i in range(2, n + 1)]


n, tree, kind, k = A[1], A[2], A[3], A[4]
abc = "abcdefghijklmnopqrstuvwxyz"[:k]
letter = [""] * (n + 1)
if tree in ("comb", "deepfirst", "bush"):
    # comb: a long stem, and at its lower end up to 25 different leaves on each atom
    # deepfirst: one leaf on each atom of the stem, the deepest leaf has the smallest number
    # bush: a stem, and leaves on random atoms of it
    stem = max(1, n // 2)
    up = list(range(1, stem))
    rest = n - stem
    if tree == "comb":
        side = min(25, max(1, rest))
        up += [max(1, stem - i // side) for i in range(rest)]
    elif tree == "deepfirst":
        up += [max(1, stem - i) for i in range(rest)]
    else:
        up += [rng.randint(1, stem) for _ in range(rest)]
else:
    up = parents(n, tree)
depth = [0] * (n + 1)
for v in range(1, n + 1):
    depth[v] = depth[up[v - 2]] + 1 if v > 1 else 1
if kind == "random":
    letter = [rng.choice(abc) for _ in range(n)]
elif kind == "same":
    letter = ["a"] * n
elif kind == "leaves":
    # the stem is all "a", the leaves have the other letters
    letter = ["a"] * n
    for i in range(max(1, n // 2), n):
        letter[i] = abc[1 + (i - n // 2) % (k - 1)]
elif kind == "period":
    # the letter depends on the depth, with a few mistakes
    part = [rng.choice(abc) for _ in range(max(2, int(n**0.5) // 2))]
    letter = [part[depth[v] % len(part)] for v in range(1, n + 1)]
    for _ in range(rng.randint(0, 3)):
        letter[rng.randrange(n)] = rng.choice(abc)
elif kind == "fib":
    a, b = "a", "ab"
    while len(b) < n + 1:
        a, b = b, b + a
    letter = [b[depth[v] - 1] for v in range(1, n + 1)]
elif kind == "late":
    # "a" everywhere, few other letters
    letter = [rng.choice(abc) if rng.random() < 0.15 else "a" for _ in range(n)]
else:
    raise ValueError(kind)
print(n)
if n > 1:
    print(*up)
print("".join(letter))
