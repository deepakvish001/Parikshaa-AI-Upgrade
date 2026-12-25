import sys


def main():
    data = iter(sys.stdin.read().split())
    n, q = int(next(data)), int(next(data))
    flags = {}

    def lines():
        for r in range(1, n + 1):
            yield ((r, c) for c in range(1, n + 1))
            yield ((c, r) for c in range(1, n + 1))
        yield ((i, i) for i in range(1, n + 1))
        yield ((i, n + 1 - i) for i in range(1, n + 1))

    def held(team):
        return sum(1 for cells in lines() if all(flags.get(x) == team for x in cells))

    for _ in range(q):
        op = next(data)
        spot = (int(next(data)), int(next(data)))
        if op == "P":
            team = int(next(data))
            flags[spot] = team
            print(held(team))
        else:
            before = held(1) + held(2)
            flags.pop(spot, None)
            print(before - held(1) - held(2))


main()
