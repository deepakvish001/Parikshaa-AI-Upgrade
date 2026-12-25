import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    cards = data[2:]
    total = 0
    for shelf in range(1, 1 << m):
        uses = [0] * m
        for card in cards:
            if card & shelf == card:
                for j in range(m):
                    uses[j] += (card >> j) & 1
        if all(uses[j] >= 2 for j in range(m) if (shelf >> j) & 1):
            total += 1
    print(total)


main()
