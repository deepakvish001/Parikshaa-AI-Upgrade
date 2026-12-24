import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, q = data[0], data[1]
    w = data[2:2 + n]
    at = 2 + n
    for _ in range(q):
        l, r, d = data[at], data[at + 1], data[at + 2]
        at += 3
        total = sum(w[l - 1:r])
        if total == 0:
            print(-1)
            continue
        left = d % total
        for card in range(l, r + 1):
            if left < w[card - 1]:
                print(card)
                break
            left -= w[card - 1]


main()
