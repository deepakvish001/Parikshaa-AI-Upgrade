import sys


def main():
    data = sys.stdin.read().split()
    n, v = int(data[0]), int(data[1])
    par = [0, 0] + [int(x) for x in data[2 : n + 1]]
    kids = [[] for _ in range(n + 1)]
    for u in range(2, n + 1):
        kids[par[u]].append(u)

    def size(u):
        total, todo = 0, [u]
        while todo:
            w = todo.pop()
            total += 1
            todo.extend(kids[w])
        return total

    reach = {0}
    before, at = 0, v
    while at != 1:
        up = par[at]
        for c in kids[up]:
            if c != at:
                s = size(c)
                reach |= {r + s for r in reach}
        at = up
        before += 1
    print(*sorted(before + 1 + r for r in reach))


main()
