import sys


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    n, budget = data[0], data[1]
    fit = []
    for i in range(n):
        price, stars = data[2 + 2 * i], data[3 + 2 * i]
        if price <= budget:
            fit.append((-stars, price, i + 1))
    print(sorted(fit)[0][2] if fit else -1)


main()
