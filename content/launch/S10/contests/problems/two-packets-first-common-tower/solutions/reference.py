import sys


def meet_times(n, nxt, queries):
    # nxt[u] is where tower u passes the ping (nxt[0] is unused). queries holds (a, b, d).
    up = [nxt]
    for _ in range(29):
        row = up[-1]
        up.append([row[x] for x in row])
    answers = []
    for a, b, d in queries:
        u = a
        for j in range(30):
            if d >> j & 1:
                u = up[j][u]
        v = b
        if u == v:
            when = d
        elif up[16][u] != up[16][v]:
            when = -1
        else:
            x, y, extra = u, v, 0
            for j in range(15, -1, -1):
                if up[j][x] != up[j][y]:
                    x = up[j][x]
                    y = up[j][y]
                    extra += 1 << j
            when = d + extra + 1
        answers.append(when)  # viz: ask
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    nxt = [0] + data[2 : n + 2]
    queries = [data[n + 2 + 3 * i : n + 5 + 3 * i] for i in range(q)]
    print(*meet_times(n, nxt, queries), sep="\n")


main()
