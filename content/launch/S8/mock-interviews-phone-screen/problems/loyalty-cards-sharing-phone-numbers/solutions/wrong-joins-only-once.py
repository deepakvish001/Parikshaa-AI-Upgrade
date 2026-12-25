import sys


def count_customers(n, first, second):
    # first[i] and second[i] are the phone ids of card i. Return (customers, most cards).
    parent = list(range(200001))

    def root(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    used = set()
    for i in range(n):
        a, b = first[i], second[i]
        if b not in used:
            parent[b] = root(a)
        elif a not in used:
            parent[a] = root(b)
        used.add(a)
        used.add(b)
    cards = {}
    for i in range(n):
        r = root(first[i])
        cards[r] = cards.get(r, 0) + 1  # viz: tally
    return len(cards), max(cards.values())


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    first = [int(data[1 + 2 * i]) for i in range(n)]
    second = [int(data[2 + 2 * i]) for i in range(n)]
    print(*count_customers(n, first, second))


main()
