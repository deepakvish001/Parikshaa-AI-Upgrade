import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    parent = [0, 0] + data[1:n]
    value = [0] + data[n:]
    below = [[] for _ in range(n + 1)]
    for v in range(2, n + 1):
        below[parent[v]].append(v)
    for v in range(1, n + 1):
        level = [v]
        total, best, levels, k = 0, None, 0, 0
        while level:
            k += 1
            total += sum(value[x] for x in level)
            if best is None or total > best:
                best, levels = total, k
            level = [c for x in level for c in below[x]]
        print(best, levels)


main()
