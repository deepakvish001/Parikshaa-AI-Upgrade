import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    edges = [tuple(data[1 + 3 * i:4 + 3 * i]) for i in range(n - 1)]

    def go(i, used):
        if i == len(edges):
            return 0
        u, v, s = edges[i]
        best = go(i + 1, used)
        if u not in used and v not in used:
            best = max(best, s + go(i + 1, used | {u, v}))
        return best

    sys.setrecursionlimit(300000)
    print(go(0, frozenset()))


main()
