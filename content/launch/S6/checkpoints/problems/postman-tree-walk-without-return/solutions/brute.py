import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    graph = [[] for _ in range(n + 1)]
    for i, p in enumerate(data[2:n + 1], 2):
        graph[i].append(p)
        graph[p].append(i)
    bit = {h: 1 << j for j, h in enumerate(data[n + 1:])}
    goal = (1 << k) - 1
    start = (1, bit.get(1, 0))
    layer, seen, steps = [start], {start}, 0
    while layer:
        nxt = []
        for u, mask in layer:
            if mask == goal:
                print(steps)
                return
            for v in graph[u]:
                state = (v, mask | bit.get(v, 0))
                if state not in seen:
                    seen.add(state)
                    nxt.append(state)
        layer = nxt
        steps += 1


main()
