import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed r c kind
# kind: a number (percent of buildings) | snake (one long winding road)
#       leftpaid | uturn | oneface | cellonce | shortest : random cities, redrawn until the named
#       mistake (left turns also cost / reversing allowed / van starts facing north / one visit per
#       square / only trips with the fewest moves) gives a different answer
def solve(g, flaw=""):
    r, c = len(g), len(g[0])
    at = {g[i][j]: (i, j) for i in range(r) for j in range(c)}
    move = ((-1, 0), (0, 1), (1, 0), (0, -1))
    start = at["S"]

    def near(i, j):
        for h, (di, dj) in enumerate(move):
            if 0 <= i + di < r and 0 <= j + dj < c and g[i + di][j + dj] != "#":
                yield h, (i + di, j + dj)

    dist = {start: 0}
    queue = [start]
    for u in queue:
        for _, v in near(*u):
            if v not in dist:
                dist[v] = dist[u] + 1
                queue.append(v)
    key = lambda cell, h: cell if flaw == "cellonce" else (cell, h)
    d, done = {}, set()
    buckets = [[(start, h) for h in ((0,) if flaw == "oneface" else range(4))]]
    cost = 0
    while cost < len(buckets):
        for cell, h in buckets[cost]:
            if key(cell, h) in done:
                continue
            done.add(key(cell, h))
            if cell == at["T"]:
                return cost
            for nh, v in near(*cell):
                turn = (nh - h) % 4
                if turn == 2 and flaw != "uturn":
                    continue
                if flaw == "shortest" and dist[v] != dist[cell] + 1:
                    continue
                price = int(turn == 1 or (flaw == "leftpaid" and turn == 3))
                if cost + price == len(buckets):
                    buckets.append([])
                buckets[cost + price].append((v, nh))
        cost += 1
    return -1


r, c, kind = A[1], A[2], A[3]
if kind in ("leftpaid", "uturn", "oneface", "cellonce", "shortest"):
    wall = 35 if kind in ("uturn", "cellonce") else 25
    while True:
        g = [["#" if rng.randint(1, 100) <= wall else "." for _ in range(c)] for _ in range(r)]
        s, t = rng.sample(range(r * c), 2)
        g[s // c][s % c] = "S"
        g[t // c][t % c] = "T"
        good = solve(g)
        if good >= 0 and solve(g, kind) != good:
            break
elif kind == "snake":
    g = [["."] * c for _ in range(r)]
    for i in range(1, r, 2):
        g[i] = ["#"] * c
        g[i][c - 1 if i % 4 == 1 else 0] = "."
    g[0][0] = "S"
    last = r - 1 if r % 2 == 1 else r - 2
    g[last][c - 1 if last % 4 == 0 else 0] = "T"
else:
    wall = int(kind)
    g = [["#" if rng.randint(1, 100) <= wall else "." for _ in range(c)] for _ in range(r)]
    s, t = rng.sample(range(r * c), 2)
    g[s // c][s % c] = "S"
    g[t // c][t % c] = "T"
print(r, c)
for row in g:
    print("".join(row))
