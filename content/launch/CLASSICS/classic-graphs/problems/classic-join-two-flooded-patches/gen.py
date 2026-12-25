import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
def near(r, c):
    for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
        if 0 <= a < n and 0 <= b < m:
            yield a, b
def grow(start, size, banned):
    blob = {start}
    edge = [start]
    while edge and len(blob) < size:
        i = rng.randrange(len(edge))
        r, c = edge[i]
        free = [p for p in near(r, c) if p not in blob and p not in banned]
        if not free:
            edge[i] = edge[-1]
            edge.pop()
            continue
        p = rng.choice(free)
        blob.add(p)
        edge.append(p)
    return blob
land = set()
if kind == "random":
    while True:
        first = grow((rng.randrange(n), rng.randrange(m)), rng.randint(1, max(1, n * m // 2)), set())
        banned = set(first)
        for r, c in first:
            banned.update(near(r, c))
        rest = [(r, c) for r in range(n) for c in range(m) if (r, c) not in banned]
        if rest:
            break
    second = grow(rng.choice(rest), rng.randint(1, max(1, n * m // 2)), banned)
    land = first | second
elif kind == "corners":
    land = {(0, 0), (n - 1, m - 1)}
elif kind == "halves":
    cut = m // 2
    land = {(r, c) for r in range(n) for c in range(m) if c != cut}
elif kind == "diagonal":
    land = {(r, c) for r in range(n) for c in range(m) if r + c < (n + m) // 2 - 1 or r + c > (n + m) // 2 - 1}
elif kind == "ring":
    land = {(r, c) for r in range(n) for c in range(m) if r in (0, n - 1) or c in (0, m - 1)}
    land |= {(r, c) for r in range(3, n - 3) for c in range(3, m - 3)}
    if not (n > 6 and m > 6):
        land.add((n // 2, m // 2))
elif kind == "comb":
    land = {(0, c) for c in range(m)}
    land |= {(r, c) for c in range(0, m, 2) for r in range(n - 3)}
    land |= {(n - 1, c) for c in range(m)}
elif kind == "tail":
    land = {(0, c) for c in range(m)}
    land |= {(r, m - 1) for r in range(n - 2)}
    land |= {(n - 1, c) for c in range(m // 3)}
print(n, m)
for r in range(n):
    print("".join("L" if (r, c) in land else "." for c in range(m)))
