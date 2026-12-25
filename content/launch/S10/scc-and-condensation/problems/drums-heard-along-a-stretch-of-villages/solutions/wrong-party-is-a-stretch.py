import sys


def drum_groups(n, l, r):
    # The drum of village i is heard in l[i]..r[i] (index 0 is not used). Return (parties, biggest).
    skip = list(range(n + 2))

    def unvisited(x):
        while skip[x] != x:
            skip[x] = skip[skip[x]]
            x = skip[x]
        return x

    finished = []
    for start in range(1, n + 1):
        if unvisited(start) != start:
            continue
        skip[start] = start + 1
        work = [start]
        while work:
            u = work[-1]
            v = unvisited(l[u])
            if v <= r[u]:
                skip[v] = v + 1
                work.append(v)
            else:
                finished.append(work.pop())

    by_left = sorted(range(1, n + 1), key=l.__getitem__)
    place = [0] * (n + 1)
    leaves = 1
    while leaves < n:
        leaves *= 2
    tree = [0] * (2 * leaves)
    for p, i in enumerate(by_left):
        place[i] = p
        tree[leaves + p] = r[i]
    for node in range(leaves - 1, 0, -1):
        tree[node] = max(tree[2 * node], tree[2 * node + 1])
    upto = [0] * (n + 1)
    for i in range(1, n + 1):
        upto[l[i]] += 1
    for x in range(1, n + 1):
        upto[x] += upto[x - 1]

    taken = [False] * (n + 1)

    def take(i):
        taken[i] = True
        node = leaves + place[i]
        tree[node] = 0
        node //= 2
        while node:
            a, b = tree[2 * node], tree[2 * node + 1]
            tree[node] = a if a > b else b
            node //= 2

    size = []
    ends = []
    for start in reversed(finished):
        if taken[start]:
            continue
        take(start)
        size.append(0)
        todo = [start]
        ends.append([start, start])
        while todo:
            x = todo.pop()
            ends[-1] = [min(ends[-1][0], x), max(ends[-1][1], x)]
            size[-1] += 1  # viz: join
            while tree[1] >= x:
                node = 1
                while node < leaves:
                    node *= 2
                    if tree[node] < x:
                        node += 1
                if node - leaves >= upto[x]:
                    break
                i = by_left[node - leaves]
                take(i)
                todo.append(i)
    return len(size), max(b - a + 1 for a, b in ends)


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    l = [0] + [int(x) for x in data[1::2]]
    r = [0] + [int(x) for x in data[2::2]]
    print(*drum_groups(n, l, r))


main()
