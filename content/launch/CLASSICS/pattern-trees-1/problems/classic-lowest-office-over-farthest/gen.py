import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
left = [0] * (n + 1)
right = [0] * (n + 1)
free = [(1, 0), (1, 1)]


def put(p, side, child):
    (left if side == 0 else right)[p] = child


def grow(first, last, slots, how):
    for i in range(first, last + 1):
        if how == "full":
            p, s = slots.pop(0)
        elif how == "young":
            p, s = slots.pop(rng.randrange(max(0, len(slots) - 4), len(slots)))
        else:
            p, s = slots.pop(rng.randrange(len(slots)))
        put(p, s, i)
        slots += [(i, 0), (i, 1)]


if kind in ("random", "full", "young"):
    grow(2, n, free, kind)
elif kind in ("path", "left", "right", "zig"):
    for i in range(2, n + 1):
        side = {"left": 0, "right": 1, "zig": i % 2}.get(kind, rng.randrange(2))
        put(i - 1, side, i)
elif kind == "twin":
    for i in range(2, n + 1):
        if i <= 3:
            put(1, i - 2, i)
        else:
            put(i - 2, rng.randrange(2), i)
elif kind == "comb":
    s = max(1, n // 2)
    for i in range(2, s + 1):
        put(i - 1, rng.randrange(2), i)
    used = [left[s], right[s]]
    grow(s + 1, n, [(s, 0), (s, 1)], "full")
elif kind == "teeth":
    spine = 1
    for i in range(2, n + 1):
        put(spine, i % 2, i)
        if i % 2:
            spine = i
else:
    big = max(1, (2 * n) // 3)
    if n >= 2:
        put(1, 0, 2)
        grow(3, big, [(2, 0), (2, 1)], "full")
        last = 1
        for i in range(max(3, big + 1), n + 1):
            put(last, 1 if last == 1 else rng.randrange(2), i)
            last = i
name = [0, 1] + rng.sample(range(2, n + 1), n - 1)
lines = [None] * (n + 1)
for u in range(1, n + 1):
    lines[name[u]] = f"{name[left[u]]} {name[right[u]]}"
print(n)
print("\n".join(lines[1:]))
