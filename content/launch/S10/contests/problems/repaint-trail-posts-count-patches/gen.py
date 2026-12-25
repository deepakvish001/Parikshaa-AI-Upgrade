import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, q, kind = A[0], A[1], A[2], A[3]
if kind == "stripes":
    posts = "".join("RG"[i % 2] for i in range(n))
elif kind == "one":
    posts = "R" * n
elif kind == "blocks":
    posts = ""
    while len(posts) < n:
        posts += rng.choice("RGB") * rng.randint(1, 4)
    posts = posts[:n]
else:
    posts = "".join(rng.choice("RGB") for _ in range(n))
perms = ["GBR", "BRG", "GRB", "BGR", "RBG"]


def span():
    if kind == "tle":
        return rng.randint(1, max(1, n // 50)), n - rng.randint(0, n // 50)
    if kind == "point" and rng.random() < 0.6:
        l = rng.randint(1, n)
        return l, l
    if kind == "ends":
        return rng.choice([1, 2, n // 2]) or 1, rng.choice([n, max(1, n - 1), n // 2 + 1])
    l, r = rng.randint(1, n), rng.randint(1, n)
    return min(l, r), max(l, r)


print(n, q)
print(posts)
for step in range(q):
    l, r = span()
    l, r = max(1, min(l, r)), min(n, max(l, r))
    ask = rng.random() < (0.5 if kind != "tle" else 0.6) or step == q - 1
    if ask:
        print(2, l, r)
    else:
        if kind in ("perm", "stripes"):
            table = rng.choice(perms)
        elif kind == "merge":
            table = rng.choice(["RRB", "RGG", "BGB", "GGB", "RGR", "RBB", "GBB"])
        elif kind == "tle":
            table = rng.choice(perms + ["RRB"]) if step % 40 else "".join(rng.choice("RGB") for _ in range(3))
        else:
            table = rng.choice(perms) if rng.random() < 0.6 else "".join(rng.choice("RGB") for _ in range(3))
        print(1, l, r, table)
