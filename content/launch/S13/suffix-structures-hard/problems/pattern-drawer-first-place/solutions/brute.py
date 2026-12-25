import sys


def main():
    data = sys.stdin.read().split()
    n, q, s = int(data[0]), int(data[1]), data[2]
    for i in range(q):
        size, k = int(data[3 + 2 * i]), int(data[4 + 2 * i])
        cards = sorted({s[a:a + size] for a in range(n - size + 1)})
        print(s.find(cards[k - 1]) + 1 if k <= len(cards) else -1)


main()
