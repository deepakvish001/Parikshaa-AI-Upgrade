import sys


def shortest_pipes(n, parent, mark):
    # parent[i] and mark[i] are for chamber i (index 0 unused). Return n answers.
    far = 10 ** 9
    depth = [0] * (n + 1)
    for v in range(2, n + 1):
        depth[v] = depth[parent[v]] + 1
    best = [far] * (n + 1)
    near = [None] + [{mark[v]: depth[v]} for v in range(1, n + 1)]
    for v in range(n, 1, -1):
        p = parent[v]
        big, small = near[p], near[v]
        if len(big) < len(small):
            big, small = small, big
        found = best[p] if best[p] < far else best[v]
        for m, d in small.items():
            if m in big:
                found = min(found, d + big[m] - 2 * depth[p])
                big[m] = min(big[m], d)
            else:
                big[m] = d
        best[p] = found
        near[p] = big  # viz: merge
    return [b if b < far else -1 for b in best[1:]]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    mark = [0] + [int(x) for x in data[1:n + 1]]
    parent = [0, 0] + [int(x) for x in data[n + 1:]]
    print(*shortest_pipes(n, parent, mark))


main()
