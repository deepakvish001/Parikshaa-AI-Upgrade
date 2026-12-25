import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[:2]
    types = data[2:2 + n]
    at = 2 + n
    for _ in range(q):
        l, r, k = data[at:at + 3]
        at += 3
        amount = {}
        for t in types[l - 1:r]:
            amount[t] = amount.get(t, 0) + 1
        cap = min(k // len(amount), max(amount.values()))
        through = sum(min(f, cap) for f in amount.values())
        print(cap, through)


main()
