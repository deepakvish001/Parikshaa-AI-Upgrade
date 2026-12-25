import sys


def main():
    it = iter(map(int, sys.stdin.read().split()))
    n = next(it)
    shelves = [[next(it) for _ in range(5)] for _ in range(n)]
    tied = [None] * 20
    q = next(it)
    for _ in range(q):
        kind = next(it)
        t = next(it) - 1
        if kind == 1:
            s = next(it) - 1
            b = next(it) - 1
            tied[t] = (s, b)
        elif kind == 2:
            v = next(it)
            if tied[t] is None:
                print("none")
            else:
                s, b = tied[t]
                shelves[s][b] += v
        elif tied[t] is None:
            print("none")
        else:
            s, b = tied[t]
            print(s + 1, shelves[s][b], sum(shelves[s]))
    print(q)


main()
