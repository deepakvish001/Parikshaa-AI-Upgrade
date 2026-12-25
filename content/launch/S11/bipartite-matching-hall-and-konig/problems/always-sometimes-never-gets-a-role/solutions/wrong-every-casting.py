import sys


def main():
    sys.setrecursionlimit(10000)
    d = list(map(int, sys.stdin.read().split()))
    n, m, k = d[:3]
    likes = [[] for _ in range(n)]
    for i in range(k):
        likes[d[3 + 2 * i] - 1].append(d[4 + 2 * i] - 1)
    best = [-1]
    every, some = [set(), set()], [set(), set()]

    def go(i, used):
        if i == n:
            size = len(used)
            if size < best[0]:
                return
            actors = set(used.values())
            roles = set(used)
            if size > best[0]:
                best[0] = size
                every[0], every[1] = set(actors), set(roles)
                some[0], some[1] = set(), set()
            every[0] &= actors
            every[1] &= roles
            some[0] |= actors
            some[1] |= roles
            return
        go(i + 1, used)
        for r in likes[i]:
            if r not in used:
                used[r] = i
                go(i + 1, used)
                del used[r]

    go(0, {})
    for side, size in ((0, n), (1, m)):
        print("".join("A" if v in every[side] else "S" if v in some[side] else "N" for v in range(size)))


main()
