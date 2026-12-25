import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, target = data[:2]
    best = [0] + [-1] * target
    for i in range(n):
        weight, strength, stock = data[2 + 3 * i:5 + 3 * i]
        after = [-1] * (target + 1)
        for total in range(target + 1):
            for used in range(min(stock, total // weight) + 1):
                before = best[total - used * weight]
                if before >= 0:
                    after[total] = max(after[total], before + used * strength)
        best = after
    print(best[target])


main()
