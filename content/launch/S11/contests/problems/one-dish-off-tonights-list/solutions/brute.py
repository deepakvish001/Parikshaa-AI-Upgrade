import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    parent = [0, 0] + data[2:n + 1]
    length = [0, 0] + data[n + 1:2 * n]
    listed = sorted(data[2 * n:2 * n + k])
    best = None
    for gone in listed:
        seen = bytearray(n + 1)
        seen[1] = 1
        total = 0
        for d in listed:
            if d == gone:
                continue
            while not seen[d]:
                seen[d] = 1
                total += length[d]
                d = parent[d]
        if best is None or total < best[0]:
            best = (total, gone)
    print(*best)


main()
