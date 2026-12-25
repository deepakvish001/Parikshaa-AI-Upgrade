import sys


def worst_corridor(n, halls, edges):
    # halls is a string of 'T', 'R', '.'; edges is a list of (u, v), 1-based. Return (damage, count).
    near = [[] for _ in range(n + 1)]
    for i, (u, v) in enumerate(edges):
        near[u].append((v, i))
        near[v].append((u, i))
    T = halls.count("T")
    R = halls.count("R")
    tel = [0] + [1 if c == "T" else 0 for c in halls]
    roc = [0] + [1 if c == "R" else 0 for c in halls]
    tin = [0] * (n + 1)
    low = [0] * (n + 1)
    tin[1] = low[1] = 1
    clock = 1
    best = 0
    hurt = 0
    stack = [(1, -1, iter(near[1]))]
    while stack:
        x, came, rest = stack[-1]
        for y, i in rest:
            if len(stack) > 1 and y == stack[-2][0]:
                continue
            if tin[y]:
                if tin[y] < low[x]:
                    low[x] = tin[y]
            else:
                clock += 1
                tin[y] = low[y] = clock
                stack.append((y, i, iter(near[y])))
                break
        else:
            stack.pop()
            if stack:
                p = stack[-1][0]
                if low[x] < low[p]:
                    low[p] = low[x]
                tel[p] += tel[x]
                roc[p] += roc[x]
                damage = tel[x] * (R - roc[x]) + roc[x] * (T - tel[x]) if low[x] > tin[p] else 0  # viz: back
                if damage > best:
                    best, hurt = damage, 1
                elif damage == best and damage > 0:
                    hurt += 1
    return best, hurt if best > 0 else len(edges)


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    halls = data[2]
    edges = [(int(data[3 + 2 * i]), int(data[4 + 2 * i])) for i in range(m)]
    print(*worst_corridor(n, halls, edges))


main()
