import sys


def read_tree(data, pos):
    # returns the values and child numbers of one tree; -1 means no child
    m = int(data[pos])
    a = [int(x) for x in data[pos + 1:pos + 1 + m]]
    val, left, right = [a[0]], [-1], [-1]
    at, i = 1, 0
    while i < len(val):
        for side in (left, right):
            if at < m:
                if a[at] != -1:
                    side[i] = len(val)
                    val.append(a[at])
                    left.append(-1)
                    right.append(-1)
                at += 1
        i += 1
    return val, left, right, pos + 1 + m


def main():
    data = sys.stdin.read().split()
    val, left, right, _ = read_tree(data, 0)
    n = len(val)
    edges = [[] for _ in range(n)]
    for x in range(n):
        for y in (left[x], right[x]):
            if y != -1:
                edges[x].append(y)
                edges[y].append(x)
    clash = []
    for x in range(n):
        near = set(edges[x])
        for y in edges[x]:
            near.update(edges[y])
        near.discard(x)
        clash.append(sum(1 << y for y in near))
    best = 0
    for mask in range(1 << n):
        total = 0
        for x in range(n):
            if mask >> x & 1:
                if mask & clash[x]:
                    break
                total += val[x]
        else:
            best = max(best, total)
    print(best)


sys.setrecursionlimit(30000)
main()
