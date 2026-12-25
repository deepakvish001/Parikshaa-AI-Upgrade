import sys


def connects(n, roads):
    adj = {}
    for a, b, _ in roads:
        adj.setdefault(a, []).append(b)
        adj.setdefault(b, []).append(a)
    seen = {1}
    todo = [1]
    while todo:
        x = todo.pop()
        for y in adj.get(x, []):
            if y not in seen:
                seen.add(y)
                todo.append(y)
    return len(seen) == n


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    roads = [tuple(data[2 + 3 * i: 5 + 3 * i]) for i in range(m)]
    plan, outside = roads[:n - 1], roads[n - 1:]
    total = 0
    for i, road in enumerate(plan):
        rest = plan[:i] + plan[i + 1:]
        need = 0
        for other in outside:
            if connects(n, rest + [other]):
                need = max(need, road[2] - other[2] + 1)
        total += need
    print(total)


main()
