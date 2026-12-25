import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, need = d[0], d[1]
    apps = [d[2 + 4 * i:6 + 4 * i] for i in range(n)]
    best = -1

    def go(i, freed, loss):
        nonlocal best
        if i == n:
            if freed >= need and (best < 0 or loss < best):
                best = loss
            return
        c, u, s, v = apps[i]
        go(i + 1, freed, loss)
        go(i + 1, freed + c, loss + u)
        go(i + 1, freed + s, loss + v)

    go(0, 0, 0)
    print(best)


main()
