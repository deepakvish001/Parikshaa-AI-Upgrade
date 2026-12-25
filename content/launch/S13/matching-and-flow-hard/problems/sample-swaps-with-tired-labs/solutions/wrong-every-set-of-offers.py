import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[:2]
    h = data[2:2 + n]
    offers = []
    for i in range(m):
        u, v, w = data[2 + n + 3 * i:5 + n + 3 * i]
        offers.append((u - 1, v - 1, w))
    best = 0
    for chosen in range(1 << m):
        sent = [0] * n
        received = [0] * n
        profit = 0
        for i in range(m):
            if chosen >> i & 1:
                u, v, w = offers[i]
                sent[u] += 1
                received[v] += 1
                profit += w
        if sent == received:
            for j in range(n):
                profit -= h[j] * sent[j] * sent[j]
            best = max(best, profit)
    print(best)


main()
