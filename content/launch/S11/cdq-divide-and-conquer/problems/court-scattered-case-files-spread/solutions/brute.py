import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    cases = [next(data) for _ in range(n)]
    for _ in range(q):
        kind, x, y = next(data), next(data), next(data)
        if kind == 1:
            cases[x - 1] = y
        else:
            first, last = {}, {}
            for place in range(x, y + 1):
                c = cases[place - 1]
                first.setdefault(c, place)
                last[c] = place
            print(sum(last[c] - first[c] for c in first))


main()
