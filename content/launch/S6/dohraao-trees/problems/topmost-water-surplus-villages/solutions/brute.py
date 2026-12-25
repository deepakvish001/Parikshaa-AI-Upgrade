import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    w = [0] + [int(x) for x in data[1:n + 1]]
    up = [0, 0] + [int(x) for x in data[n + 1:]]

    def path(v):
        out = [v]
        while v != 1:
            v = up[v]
            out.append(v)
        return out

    paths = [None] + [path(v) for v in range(1, n + 1)]
    good = [False] * (n + 1)
    for v in range(1, n + 1):
        good[v] = sum(w[u] for u in range(1, n + 1) if v in paths[u]) >= 0
    boards = covered = 0
    for v in range(1, n + 1):
        hits = [u for u in paths[v] if good[u]]
        if hits:
            covered += 1
            if hits == [v]:
                boards += 1
    print(boards, covered)


main()
