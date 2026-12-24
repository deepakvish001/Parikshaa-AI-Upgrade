import sys


def longest_wet(n, k, parent, length):
    # parent[i] and length[i] belong to the pipe into joint i, for i = 2..n
    wet = [False] * (n + 1)
    wet[1] = True
    total = 0
    for _ in range(k):
        dry = [0] * (n + 1)
        for i in range(2, n + 1):
            if not wet[i]:
                dry[i] = dry[parent[i]] + length[i]
        at = max(range(n + 1), key=dry.__getitem__)
        total += dry[at]
        while at and not wet[at]:
            wet[at] = True
            at = parent[at]
    return total
    best = [0] * (n + 1)
    chains = []
    for i in range(n, 1, -1):
        p = parent[i]
        reach = best[i] + length[i]
        if reach > best[p]:  # viz: join
            reach, best[p] = best[p], reach
        if reach:
            chains.append(reach)
    chains.append(best[1])
    chains.sort(reverse=True)
    return sum(chains[:k])


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    parent = [0, 0] + [int(x) for x in data[2:n + 1]]
    length = [0, 0] + [int(x) for x in data[n + 1:2 * n]]
    print(longest_wet(n, k, parent, length))


main()
