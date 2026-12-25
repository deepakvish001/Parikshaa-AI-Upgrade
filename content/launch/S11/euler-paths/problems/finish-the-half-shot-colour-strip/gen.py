import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, L, kind = A[1], A[2], A[3]
total = k ** L
nodes = total // k
def word(c):
    s = ""
    for _ in range(L):
        s = str(c % k) + s
        c //= k
    return s
def walk(steps, prefer):
    start = 0 if prefer == "zero" else rng.randrange(total)
    used = {start}
    out = [word(start)]
    node = start % nodes
    while len(used) < steps:
        free = [d for d in range(k) if node * k + d not in used]
        if not free:
            break
        d = free[-1] if prefer == "high" else free[0] if prefer == "zero" else rng.choice(free)
        used.add(node * k + d)
        out.append(str(d))
        node = (node * k + d) % nodes
    return "".join(out)
def full():
    ptr = [0] * nodes
    order = [rng.sample(range(k), k) for _ in range(nodes)]
    stack = [(0, -1)]
    out = []
    while stack:
        node, came = stack[-1]
        if ptr[node] < k:
            d = order[node][ptr[node]]
            ptr[node] += 1
            stack.append(((node * k + d) % nodes, d))
        else:
            stack.pop()
            if came >= 0:
                out.append(str(came))
    return "0" * (L - 1) + "".join(reversed(out))
if kind == "zeros":
    shot = "0" * L
elif kind == "top":
    shot = str(k - 1) * L
elif kind == "one":
    shot = word(rng.randrange(total))
elif kind == "walk":
    shot = walk(rng.randint(1, total), "any")
elif kind == "short":
    shot = walk(rng.randint(1, max(1, total // 10)), "any")
elif kind == "greedy":
    shot = walk(rng.randint(1, total), "zero")
elif kind == "cut":
    shot = full()[:L + rng.randrange(total)]
elif kind == "early":
    shot = full()[:L + rng.randrange(1 + total // 50)]
elif kind == "whole":
    shot = full()
elif kind == "repeat":
    s = walk(rng.randint(1, max(1, total // 2)), "any")
    at = rng.randrange(len(s) - L + 1)
    shot = (s + s[at:at + L])[:total + L - 1]
elif kind == "island":
    d = str(k - 1)
    shot = "0" + d * (L - 1) + "0"
    shot = shot[:total + L - 1]
print(k, L)
print(shot)
