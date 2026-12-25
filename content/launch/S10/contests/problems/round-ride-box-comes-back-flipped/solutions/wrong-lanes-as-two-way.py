import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    out = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v, r = data[2 + 3 * i: 5 + 3 * i]
        out[u].append((v, r))
        out[v].append((u, r))
    mark = [None] * (n + 1)
    answer = ["0"] * n
    for start in range(1, n + 1):
        if mark[start] is not None:
            continue
        mark[start] = 0
        group = [start]
        odd = False
        for at in group:
            for to, r in out[at]:
                if mark[to] is None:
                    mark[to] = mark[at] ^ r
                    group.append(to)
                elif mark[to] != mark[at] ^ r:
                    odd = True
        if odd:
            for x in group:
                answer[x - 1] = "1"
    print("".join(answer))


main()
