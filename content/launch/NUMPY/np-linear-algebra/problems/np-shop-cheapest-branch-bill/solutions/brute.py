import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    for _ in range(next(data)):
        c, p, s = next(data), next(data), next(data)
        qty = [[next(data) for _ in range(p)] for _ in range(c)]
        price = [[next(data) for _ in range(s)] for _ in range(p)]
        branches = []
        bills = []
        for wanted in qty:
            best = None
            where = 0
            for k in range(s):
                bill = 0
                for j in range(p):
                    bill += wanted[j] * price[j][k]
                if best is None or bill < best:
                    best = bill
                    where = k + 1
            branches.append(where)
            bills.append(best)
        print(*branches)
        print(*bills)


main()
