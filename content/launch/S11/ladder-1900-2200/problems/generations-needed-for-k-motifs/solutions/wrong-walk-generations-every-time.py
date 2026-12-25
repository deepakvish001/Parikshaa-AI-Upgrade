import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[:2]
    motif = data[2:n + 2]
    kids = [[] for _ in range(n + 1)]
    for i in range(2, n + 1):
        kids[data[n + i]].append(i)
    at = 2 * n + 1
    for j in range(q):
        v, k = data[at + 2 * j], data[at + 2 * j + 1]
        level, seen, g, answer = [v], set(), 0, -1
        while level:
            for x in level:
                seen.add(motif[x - 1])
            if len(seen) >= k:
                answer = g
                break
            level = [y for x in level for y in kids[x]]
            g += 1
        print(answer)


main()
