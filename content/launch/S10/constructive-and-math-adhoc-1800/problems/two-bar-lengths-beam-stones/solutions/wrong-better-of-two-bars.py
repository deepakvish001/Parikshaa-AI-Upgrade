import sys


def best_reading(n, k, m, a):
    # a[i] is +w or -w. Return the largest sum that the moves can reach.
    x, y = k, m
    while y:
        x, y = y, x % y
    g = x
    total = 0
    loss_keep, loss_turn = 0, 0
    for r in range(g):
        negatives, small = 0, abs(a[r])
        for i in range(r, n, g):
            total += abs(a[i])
            small = min(small, abs(a[i]))
            if a[i] < 0:
                negatives += 1
        if negatives % 2 == 1:
            loss_keep += 2 * small  # viz: cls
        else:
            loss_turn += 2 * small  # viz: even
    return total - min(loss_keep, loss_turn)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, m = data[0], data[1], data[2]
    print(max(best_reading(n, k, k, data[3:]), best_reading(n, m, m, data[3:])))


main()
