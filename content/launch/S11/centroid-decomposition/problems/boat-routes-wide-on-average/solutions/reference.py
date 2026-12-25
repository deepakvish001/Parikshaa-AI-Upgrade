import sys


def wide_routes(n, t, u, v, w):
    # u[i], v[i], w[i] is stretch i, for i = 0..n-2. Return the number of comfortable pairs.
    near = [[] for _ in range(n + 1)]
    for a, b, c in zip(u, v, w):
        near[a].append((b, c - t))
        near[b].append((a, c - t))
    removed = [False] * (n + 1)
    parent = [0] * (n + 1)
    size = [0] * (n + 1)

    def pairs(sums):
        sums.sort()
        i, j = 0, len(sums) - 1
        found = 0
        while i < j:
            if sums[i] + sums[j] >= 0:
                found += j - i
                j -= 1
            else:
                i += 1
        return found

    total = 0
    todo = [1]
    while todo:
        root = todo.pop()
        parent[root] = 0
        order = [root]
        for x in order:
            for y, _ in near[x]:
                if y != parent[x] and not removed[y]:
                    parent[y] = x
                    order.append(y)
        whole = len(order)
        for x in order:
            size[x] = 1
        centre = 0
        for x in reversed(order):
            heavy = whole - size[x]
            for y, _ in near[x]:
                if y != parent[x] and not removed[y] and size[y] > heavy:
                    heavy = size[y]
            if heavy * 2 <= whole:
                centre = x
                break
            size[parent[x]] += size[x]
        removed[centre] = True
        every = [0]
        same = 0
        for first, step in near[centre]:
            if removed[first]:
                continue
            branch = []
            stack = [(first, centre, step)]
            while stack:
                x, came, value = stack.pop()
                branch.append(value)
                for y, d in near[x]:
                    if y != came and not removed[y]:
                        stack.append((y, x, value + d))
            every += branch
            same += pairs(branch)
            todo.append(first)
        total += pairs(every) - same  # viz: count
    return total


def main():
    data = sys.stdin.read().split()
    n, t = int(data[0]), int(data[1])
    u = [int(x) for x in data[2::3]]
    v = [int(x) for x in data[3::3]]
    w = [int(x) for x in data[4::3]]
    print(wide_routes(n, t, u, v, w))


main()
