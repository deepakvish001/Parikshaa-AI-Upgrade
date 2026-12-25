import sys


def main():
    d = sys.stdin.read().split()
    n, m = int(d[0]), int(d[1])
    kinds = d[2]
    before = [[] for _ in range(n)]
    for i in range(m):
        before[int(d[4 + 2 * i]) - 1].append(int(d[3 + 2 * i]) - 1)
    done = [False] * n
    left, shift, empty = n, 0, 0
    while left and empty < 2:
        kind = "DN"[shift % 2]
        shift += 1
        did = False
        again = True
        while again:
            again = False
            for x in range(n):
                if not done[x] and kinds[x] == kind and all(done[y] for y in before[x]):
                    done[x] = True
                    left -= 1
                    did = again = True
        empty = 0 if did else empty + 1
    print(-1 if left else shift)


main()
