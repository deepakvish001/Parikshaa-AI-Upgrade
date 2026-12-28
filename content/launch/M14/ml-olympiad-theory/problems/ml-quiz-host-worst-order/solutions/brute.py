import sys


def safe(rules, price, asked, budget):
    for x in range(len(price)):
        if x in asked:
            continue
        fine = False
        for guess in (0, 1):
            good = True
            for truth in (0, 1):
                left = [q for q in rules if q[x] == truth]
                if not left:
                    continue
                money = budget - (price[x] if truth != guess else 0)
                if money < 0 or not safe(left, price, asked | {x}, money):
                    good = False
                    break
            if good:
                fine = True
                break
        if not fine:
            return False
    return True


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        r, n = data[at], data[at + 1]
        price = data[at + 2:at + 2 + n]
        at += 2 + n
        rules = [tuple(data[at + i * n:at + i * n + n]) for i in range(r)]
        at += r * n
        sums = {0}
        for c in price:
            sums |= {s + c for s in sums}
        for budget in sorted(sums):
            if safe(rules, price, frozenset(), budget):
                print(budget)
                break


main()
