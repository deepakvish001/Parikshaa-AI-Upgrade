import sys


def judge_menus(rows, menus, guess):
    table = []
    for menu in menus:
        up = weights = fixed = 0.0
        for x, s, p, r in rows:
            w = menu[x][s] / p
            up += w * r
            weights += w
            expected = 0.0
            for chance, g in zip(menu[x], guess[x]):
                expected += chance * g
            fixed += expected + w * (r - guess[x][s])
        table.append((up / len(rows), up / weights if weights > 0 else 0.0, fixed / len(rows)))
    best = 0
    top = max(row[2] for row in table)
    while table[best][2] < top - 1e-9:
        best += 1
    return table, best


def main():
    read = iter(sys.stdin.read().split())
    for _ in range(int(next(read))):
        n, periods, snacks, count = [int(next(read)) for _ in range(4)]
        rows = []
        for _ in range(n):
            rows.append((int(next(read)) - 1, int(next(read)) - 1, float(next(read)), float(next(read))))
        guess = [[float(next(read)) for _ in range(snacks)] for _ in range(periods)]
        menus = [[[float(next(read)) for _ in range(snacks)] for _ in range(periods)] for _ in range(count)]
        table, best = judge_menus(rows, menus, guess)
        for row in table:
            print("%.6f %.6f %.6f" % row)
        print(best + 1)


main()
