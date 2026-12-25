import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    count = data[1:n + 1]
    price = data[n + 1:]
    best = [None]

    def go(i, used, lost):
        if i == n:
            if best[0] is None or lost < best[0]:
                best[0] = lost
            return
        for keep in range(count[i] + 1):
            if keep and keep in used:
                continue
            go(i + 1, used | {keep}, lost + (count[i] - keep) * price[i])

    go(0, frozenset(), 0)
    print(best[0])


main()
