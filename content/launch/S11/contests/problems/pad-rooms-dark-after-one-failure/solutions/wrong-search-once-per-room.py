import sys


def main():
    data = sys.stdin.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    gens = [int(x) for x in data[3:3 + k]]
    near = [[] for _ in range(n + 1)]
    at = 3 + k
    for _ in range(m):
        a, b = int(data[at]), int(data[at + 1])
        at += 2
        near[a].append(b)
        near[b].append(a)

    def powered(gone):
        seen = bytearray(n + 1)
        queue = [g for g in gens if g != gone]
        for g in queue:
            seen[g] = 1
        for x in queue:
            for y in near[x]:
                if y != gone and not seen[y]:
                    seen[y] = 1
                    queue.append(y)
        return seen

    before = powered(0)
    result = []
    for v in range(1, n + 1):
        after = powered(v)
        result.append(sum(1 for x in range(1, n + 1) if x != v and before[x] and not after[x]))
    print(*result)


main()
