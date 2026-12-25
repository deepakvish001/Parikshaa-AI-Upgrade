import sys


def main():
    data = sys.stdin.read().split()
    r, c = int(data[0]), int(data[1])
    field = "".join(data[2:2 + r])
    cost = [int(x) for x in data[2 + r:]]
    lanes = []
    at = 0
    for i in range(r):
        for j in range(c - 1):
            lanes.append((i * c + j, i * c + j + 1, cost[at]))
            at += 1
    for i in range(r - 1):
        for j in range(c):
            lanes.append((i * c + j, i * c + j + c, cost[at]))
            at += 1
    lanes = sorted(x for x in lanes if field[x[0]] != "#" and field[x[1]] != "#")
    huts = [x for x in range(r * c) if field[x] == "*"]
    last = {}
    for t, (a, b, w) in enumerate(lanes):
        last[a] = last[b] = t
    degree = [0] * (r * c)
    used = []
    best = [None, 0]

    def together():
        near = {}
        for a, b in used:
            near.setdefault(a, []).append(b)
            near.setdefault(b, []).append(a)
        seen, stack = {huts[0]}, [huts[0]]
        while stack:
            for y in near.get(stack.pop(), []):
                if y not in seen:
                    seen.add(y)
                    stack.append(y)
        return all(x in seen for x in huts) and all(x in seen for x in near)

    def choose(t, total):
        if best[0] is not None and total > best[0]:
            return
        if t == len(lanes):
            if together():
                if total == best[0]:
                    best[1] += 1
                else:
                    best[0], best[1] = total, 1
            return
        a, b, w = lanes[t]
        for walks in range(3):
            degree[a] += walks
            degree[b] += walks
            if walks:
                used.append((a, b))
            if all(last[x] != t or degree[x] % 2 == 0 for x in (a, b)):
                choose(t + 1, total + walks * w)
            if walks:
                used.pop()
            degree[a] -= walks
            degree[b] -= walks

    choose(0, 0)
    if best[0] is None:
        print(-1)
    else:
        print(best[0], best[1] % 1000000007)


main()
