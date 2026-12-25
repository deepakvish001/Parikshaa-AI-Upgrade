import sys


def main():
    data = sys.stdin.read().split()
    n, hours = int(data[0]), int(data[1])
    cards = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n)]
    won = [0] * n
    for h in range(1, hours + 1):
        winner = min(range(n), key=lambda i: (cards[i][0] + cards[i][1] * h, cards[i][1], i))
        won[winner] += 1
    print(*won)


main()
