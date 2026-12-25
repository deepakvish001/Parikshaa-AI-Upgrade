import sys


def worst_road(n, potters, pits, roads):
    # potters and pits are indexed from 1, roads is a list of (u, v). Return (pairs, road number).
    near = [[] for _ in range(n + 1)]
    for i, (u, v) in enumerate(roads, 1):
        near[u].append((v, i))
        near[v].append((u, i))
    all_potters, all_pits = sum(potters), sum(pits)
    inside_potters, inside_pits = potters[:], pits[:]
    order = [0] * (n + 1)
    low = [0] * (n + 1)
    order[1] = low[1] = timer = 1
    stack = [(1, 0, iter(near[1]))]
    parent = [0] * (n + 1)
    best, road = 0, 0
    while stack:
        x, came, todo = stack[-1]
        for y, i in todo:
            if y == parent[x]:
                continue
            if order[y]:
                low[x] = min(low[x], order[y])
            else:
                timer += 1
                order[y] = low[y] = timer
                parent[y] = x
                stack.append((y, i, iter(near[y])))
                break
        else:
            stack.pop()
            if stack:
                up = stack[-1][0]
                low[up] = min(low[up], low[x])
                inside_potters[up] += inside_potters[x]
                inside_pits[up] += inside_pits[x]
                if low[x] > order[up]:  # viz: check
                    p, q = inside_potters[x], inside_pits[x]
                    lost = p * (all_pits - q) + (all_potters - p) * q
                    if lost > best or (lost == best and lost > 0 and came < road):
                        best, road = lost, came
    return best, road


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    potters = [0] + data[2:2 + n]
    pits = [0] + data[2 + n:2 + 2 * n]
    e = data[2 + 2 * n:]
    roads = list(zip(e[0::2], e[1::2]))
    print(*worst_road(n, potters, pits, roads))


main()
