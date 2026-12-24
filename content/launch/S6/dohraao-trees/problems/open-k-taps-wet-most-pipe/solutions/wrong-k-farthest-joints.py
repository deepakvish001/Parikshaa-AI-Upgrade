import sys


def longest_wet(n, k, parent, length):
    # parent[i] and length[i] belong to the pipe into joint i, for i = 2..n
    far = [0] * (n + 1)
    inner = set(parent[2:])
    for i in range(2, n + 1):
        far[i] = far[parent[i]] + length[i]
    return sum(sorted((far[i] for i in range(2, n + 1) if i not in inner), reverse=True)[:k])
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
