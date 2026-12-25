import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    rows = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    at = 2 + 2 * n
    for k in range(q):
        l, r = data[at + 2 * k], data[at + 2 * k + 1]
        opening = {}
        for account, balance in rows:
            opening.setdefault(account, balance)
        risen = set()
        for account, balance in rows[l - 1:r]:
            if account not in opening:
                opening[account] = balance
            elif balance > opening[account]:
                risen.add(account)
        print(len(risen))


main()
