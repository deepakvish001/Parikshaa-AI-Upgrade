import sys


def best_food(cap, w, p, c, q):
    # fills the bag kind by kind, the best value per gram (pouch included) first
    order = sorted(range(len(w)), key=lambda i: -(p[i] * c[i]) / (w[i] * c[i] + q[i]))
    total = 0
    for i in order:
        take = min(c[i], (cap - q[i]) // w[i])
        if take > 0:
            total += take * p[i]
            cap -= take * w[i] + q[i]
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, cap = data[0], data[1]
    end = 4 * n + 2
    print(best_food(cap, data[2:end:4], data[3:end:4], data[4:end:4], data[5:end:4]))


main()
