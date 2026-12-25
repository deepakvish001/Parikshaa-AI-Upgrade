import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    best = {}
    for i in range(n):
        f, r = int(data[2 + 2 * i]), int(data[3 + 2 * i])
        if r not in best or f < best[r]:
            best[r] = f
    cards = sorted((f, r) for r, f in best.items())
    if len(cards) == 1:
        cards.append(cards[0])
    cards = cards[:300]
    at = 2 + 2 * n
    for k in range(q):
        a, b = int(data[at + 2 * k]), int(data[at + 2 * k + 1])
        first = sorted((f + r * a, i) for i, (f, r) in enumerate(cards))[:2]
        other = sorted((f + r * b, i) for i, (f, r) in enumerate(cards))[:2]
        print(min(x + y for x, i in first for y, j in other if i != j))


main()
