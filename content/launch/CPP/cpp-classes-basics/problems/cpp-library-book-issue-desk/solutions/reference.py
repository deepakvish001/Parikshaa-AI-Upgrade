import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    b, m, q = data[:3]
    free = {1: [0] + data[3:3 + b], 2: [0] + data[3:3 + b]}
    loans = {1: set(), 2: set()}
    count = {1: [0] * (m + 1), 2: [0] * (m + 1)}
    for i in range(q):
        d, kind, who, book = data[3 + b + 4 * i:7 + b + 4 * i]
        if kind == 1:
            if (who, book) in loans[d]:
                res = 1
            elif count[d][who] == 3:
                res = 2
            elif free[d][book] == 0:
                res = 3
            else:
                res = 0
                loans[d].add((who, book))
                count[d][who] += 1
                free[d][book] -= 1
        else:
            res = 0
            if (who, book) in loans[d]:
                res = 1
                loans[d].remove((who, book))
                count[d][who] -= 1
                free[d][book] += 1
        print(res, free[d][book], count[d][who])


main()
