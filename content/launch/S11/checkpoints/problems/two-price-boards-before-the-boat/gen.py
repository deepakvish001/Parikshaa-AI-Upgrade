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


n, kind, top = A[1], A[2], A[3]
up = [0] * (n + 1)
who = [""] * (n + 1)
price = [0] * (n + 1)
if kind in ("chain", "chainspare", "block", "blockspare", "twoblocks"):
    low = rng.randint(1, max(1, top // 4))
    high = lambda: rng.randint(max(1, top - top // 4), top)
    if kind.startswith("chain"):
        spine, v = 1, 2
        reserve = 4 if kind == "chainspare" else 1
        while v + 1 + reserve <= n:
            up[v] = spine
            price[v] = high()
            up[v + 1] = spine
            who[spine] = "H"
            spine = v + 1
            v += 2
        who[spine] = "H"
        up[v] = spine
        price[v] = low
        v += 1
        if kind == "chainspare" and v + 2 <= n:
            up[v] = spine
            who[v] = "S"
            fork = v
            for u in (v + 1, v + 2):
                up[u] = fork
                price[u] = high()
            v += 3
        for u in range(v, n + 1):
            up[u] = spine
            price[u] = high()
    elif kind == "twoblocks":
        half = (n + 1) // 2
        who[1] = "H"
        up[2] = 1
        price[2] = low
        up[3] = 1
        who[3] = "S"
        up[4] = 3
        up[5] = 3
        who[4] = who[5] = "H"
        for u in range(6, n + 1):
            up[u] = 4 if u <= half else 5
            price[u] = high()
    else:
        who[1] = "H"
        up[2] = 1
        price[2] = low
        up[3] = 1
        who[3] = "H" if kind == "block" else "S"
        for u in range(4, n + 1):
            up[u] = 3
            price[u] = high()
else:
    if kind in ("starh", "stars"):
        up = [0, 0] + [1] * (n - 1)
    elif kind == "deep":
        up = [0, 0] + parents(n, "deep") if n > 1 else [0, 0]
    elif kind == "binary":
        up = [0, 0] + [i // 2 for i in range(2, n + 1)]
    elif n > 1:
        up = [0, 0] + parents(n, "random")
    inner = set(up[2:n + 1])
    share = {"hmost": 0.85, "smost": 0.15, "starh": 1.0, "stars": 0.0}.get(kind, 0.5)
    depth = [0] * (n + 1)
    for v in range(1, n + 1):
        if v > 1:
            depth[v] = depth[up[v]] + 1
        if v in inner:
            if kind == "binary":
                who[v] = "HS"[depth[v] % 2]
            else:
                who[v] = "H" if rng.random() < share else "S"
        elif kind == "equal":
            price[v] = top
        elif kind == "two":
            price[v] = rng.choice((1, top))
        else:
            price[v] = rng.randint(1, top)
for v in range(1, n + 1):
    if price[v]:
        who[v] = "M"
print(n)
if n > 1:
    print(*up[2:n + 1])
print("".join(who[1:n + 1]))
print(*price[1:n + 1])
