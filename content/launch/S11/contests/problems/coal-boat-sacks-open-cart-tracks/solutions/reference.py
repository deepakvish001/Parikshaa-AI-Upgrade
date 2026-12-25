import sys


def coal_sacks(n, q, u, v, c):
    # day i changes the pair u[i], v[i] and brings c[i] sacks. Return the n totals.
    size = 1
    while size < q:
        size *= 2
    tree = [[] for _ in range(2 * size)]

    def cover(low, high, edge):
        low += size
        high += size
        while low < high:
            if low & 1:
                tree[low].append(edge)
                low += 1
            if high & 1:
                high -= 1
                tree[high].append(edge)
            low >>= 1
            high >>= 1

    since = {}
    for day in range(q):
        key = (min(u[day], v[day]), max(u[day], v[day]))
        if key in since:
            cover(since.pop(key), day, key)
        else:
            since[key] = day
    for key, day in since.items():
        cover(day, q, key)
    top = list(range(n + 1))
    count = [1] * (n + 1)
    tag = [0] * (n + 1)
    base = [0] * (n + 1)
    joined = []
    stack = [(1, -1)]
    while stack:
        node, mark = stack.pop()
        if mark >= 0:
            while len(joined) > mark:
                child = joined.pop()
                root = top[child]
                tag[child] += tag[root] - base[child]
                count[root] -= count[child]
                top[child] = child
            continue
        stack.append((node, len(joined)))
        for x, y in tree[node]:
            while top[x] != x:
                x = top[x]
            while top[y] != y:
                y = top[y]
            if x != y:
                if count[x] < count[y]:
                    x, y = y, x
                top[y] = x
                count[x] += count[y]
                base[y] = tag[x]
                joined.append(y)
        if node < size:
            stack.append((2 * node + 1, -1))
            stack.append((2 * node, -1))
        elif node - size < q:
            root = 1
            while top[root] != root:
                root = top[root]
            tag[root] += c[node - size]  # viz: day
    return tag[1:]


def main():
    d = list(map(int, sys.stdin.read().split()))
    print(*coal_sacks(d[0], d[1], d[2::3], d[3::3], d[4::3]))


main()
