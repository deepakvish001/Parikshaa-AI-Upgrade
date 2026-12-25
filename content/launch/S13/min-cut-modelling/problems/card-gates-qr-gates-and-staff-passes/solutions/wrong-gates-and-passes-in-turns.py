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
        companies.append((p, q, r, [x - 1 for x in data[at + 4:at + 4 + k]]))
        at += 4 + k
    gate = [0 if card[i] <= qr[i] else 1 for i in range(n)]
    best = None
    while True:
        total = sum(qr[i] if gate[i] else card[i] for i in range(n))
        on_card, on_qr = card[:], qr[:]
        for p, q, r, stops in companies:
            k = sum(gate[i] for i in stops)
            a, b = p * k, q * (len(stops) - k)
            total += min(a, b, r)
            if a <= b and a <= r:
                for i in stops:
                    on_qr[i] += p
            elif b <= r:
                for i in stops:
                    on_card[i] += q
        if best is not None and total >= best:
            break
        best = total
        gate = [0 if on_card[i] <= on_qr[i] else 1 for i in range(n)]
    print(best)


main()
