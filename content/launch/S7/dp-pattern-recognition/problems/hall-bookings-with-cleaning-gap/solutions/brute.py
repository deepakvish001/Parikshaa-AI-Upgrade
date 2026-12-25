import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, g = data[0], data[1]
    shows = sorted(tuple(data[2 + 3 * i:5 + 3 * i]) for i in range(n))

    def go(i, ready):
        if i == n:
            return 0
        s, e, f = shows[i]
        best = go(i + 1, ready)
        if s >= ready:
            best = max(best, f + go(i + 1, e + g))
        return best

    print(go(0, 0))


main()
