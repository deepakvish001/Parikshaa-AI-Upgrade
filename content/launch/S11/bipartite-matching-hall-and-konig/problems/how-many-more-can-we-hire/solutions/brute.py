import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, n, q = data[:3]
    stock = data[3:3 + m]
    groups = [(data[3 + m + 2 * i], data[4 + m + 2 * i]) for i in range(n)]
    asks = data[3 + m + 2 * n:]
    spare = []
    for t in range(1 << m):
        have = sum(stock[j] for j in range(m) if t >> j & 1)
        need = sum(c for c, mask in groups if mask & t == mask)
        spare.append(have - need)
    out = []
    for ask in asks:
        if min(spare) < 0:
            out.append(-1)
        else:
            out.append(min(spare[t] for t in range(1 << m) if t & ask == ask))
    print(*out)


main()
