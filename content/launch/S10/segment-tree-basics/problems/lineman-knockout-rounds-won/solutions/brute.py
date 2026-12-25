import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, q = d[0], d[1]
    score = d[2:2 + n]
    i = 2 + n
    for _ in range(q):
        t, p, x = d[i], d[i + 1], d[i + 2]
        i += 3
        if t == 1:
            score[p - 1] = x
            continue
        alive = [(score[k], k) for k in range(n)]
        wins = 0
        while len(alive) > 1:
            nxt = []
            for k in range(0, len(alive), 2):
                a, b = alive[k], alive[k + 1]
                w = a if a[0] >= b[0] else b
                if w[1] == p - 1:
                    wins += 1
                nxt.append(w)
            alive = nxt
        print(wins)


main()
