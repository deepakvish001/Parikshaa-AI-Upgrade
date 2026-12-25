import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    cards = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n)]
    at = 2 + 2 * n
    for k in range(q):
        a, b = int(data[at + 2 * k]), int(data[at + 2 * k + 1])
        print(min(cards[i][0] + cards[i][1] * a + cards[j][0] + cards[j][1] * b for i in range(n) for j in range(n) if i != j))


main()
