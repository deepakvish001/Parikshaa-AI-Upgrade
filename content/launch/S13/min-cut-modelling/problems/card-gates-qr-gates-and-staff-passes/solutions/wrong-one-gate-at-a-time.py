import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    card = data[2:2 + n]
    qr = data[2 + n:2 + 2 * n]
    at = 2 + 2 * n
    companies = []
    member = [[] for _ in range(n)]
    for j in range(m):
        p, q, r, k = data[at:at + 4]
        companies.append((p, q, r, k))
        for x in data[at + 4:at + 4 + k]:
            member[x - 1].append(j)
        at += 4 + k
    gate = [0 if card[i] <= qr[i] else 1 for i in range(n)]
    have = [0] * m
    for i in range(n):
        for j in member[i]:
            have[j] += gate[i]

    def refund(j, k):
        p, q, r, size = companies[j]
        return min(p * k, q * (size - k), r)

    changed = True
    while changed:
        changed = False
        for i in range(n):
            step = -1 if gate[i] else 1
            gain = (qr[i] - card[i]) * step
            for j in member[i]:
                gain += refund(j, have[j] + step) - refund(j, have[j])
            if gain < 0:
                gate[i] = 1 - gate[i]
                for j in member[i]:
                    have[j] += step
                changed = True
    print(sum(qr[i] if gate[i] else card[i] for i in range(n)) + sum(refund(j, have[j]) for j in range(m)))


main()
