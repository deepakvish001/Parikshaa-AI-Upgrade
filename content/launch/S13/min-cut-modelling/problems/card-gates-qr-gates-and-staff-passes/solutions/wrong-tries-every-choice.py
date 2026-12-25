import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    card = data[2:2 + n]
    qr = data[2 + n:2 + 2 * n]
    at = 2 + 2 * n
    companies = []
    for _ in range(m):
        p, q, r, k = data[at:at + 4]
        companies.append((p, q, r, k, sum(1 << (x - 1) for x in data[at + 4:at + 4 + k])))
        at += 4 + k
    best = None
    for mask in range(1 << n):
        total = 0
        for i in range(n):
            total += qr[i] if mask >> i & 1 else card[i]
        for p, q, r, k, stops in companies:
            with_qr = bin(stops & mask).count("1")
            total += min(p * with_qr, q * (k - with_qr), r)
        if best is None or total < best:
            best = total
    print(best)


main()
