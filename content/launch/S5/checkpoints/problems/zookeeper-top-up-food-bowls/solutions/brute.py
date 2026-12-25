import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    pile = []
    for _ in range(next(data)):
        kind = next(data)
        if kind == 1:
            pile.append(next(data))
        elif kind == 2:
            print(pile.pop() if pile else -1)
        else:
            k, b = next(data), next(data)
            for i in range(max(0, len(pile) - k), len(pile)):
                pile[i] += b


main()
