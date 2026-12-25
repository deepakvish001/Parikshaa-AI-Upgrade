import sys


def below(u, left, right):
    found, todo = set(), [u]
    while todo:
        x = todo.pop()
        found.add(x)
        for y in (left[x], right[x]):
            if y:
                todo.append(y)
    return found


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    left = [0] + [int(x) for x in data[1:2 * n + 1:2]]
    right = [0] + [int(x) for x in data[2:2 * n + 2:2]]
    depth = {1: 0}
    todo = [1]
    for u in todo:
        for v in (left[u], right[u]):
            if v:
                depth[v] = depth[u] + 1
                todo.append(v)
    far = max(depth.values())
    targets = {u for u in depth if depth[u] == far}
    best = 1
    for u in range(1, n + 1):
        if targets <= below(u, left, right) and depth[u] > depth[best]:
            best = u
    print(best, far)


main()
