import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, B = data[0], data[1]

    def go(i, left):
        if i == n:
            return 0
        p, s = data[2 + 2 * i], data[3 + 2 * i]
        best = go(i + 1, left)
        if p <= left:
            best = max(best, s + go(i + 1, left - p))
        return best

    print(go(0, B))


main()
