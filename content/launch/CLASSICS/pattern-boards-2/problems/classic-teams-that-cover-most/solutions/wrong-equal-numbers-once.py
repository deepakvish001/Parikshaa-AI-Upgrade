import sys


def max_or_count(n, a):
    # Return (largest OR, number of non-empty squads that reach it).
    ways = {0: 1}
    top = 0
    for x in set(a):
        top |= x
        for value, count in list(ways.items()):
            joined = value | x
            ways[joined] = ways.get(joined, 0) + count  # viz: add
    total = ways[top]
    if top == 0:
        total -= 1
    return top, total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:]]
    print(*max_or_count(n, a))


main()
