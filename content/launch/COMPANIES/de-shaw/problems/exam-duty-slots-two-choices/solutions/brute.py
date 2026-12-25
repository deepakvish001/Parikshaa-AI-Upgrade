import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    cards = [data[2 + 3 * i:5 + 3 * i] for i in range(n)]
    best = -1
    def go(i, used, cost):
        nonlocal best
        if i == n:
            if best < 0 or cost < best:
                best = cost
            return
        a, b, w = cards[i]
        if a not in used:
            go(i + 1, used | {a}, cost)
        if b != a and b not in used:
            go(i + 1, used | {b}, cost + w)
    go(0, frozenset(), 0)
    print(best)
main()
