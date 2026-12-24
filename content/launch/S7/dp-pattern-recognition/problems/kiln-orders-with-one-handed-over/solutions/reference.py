import sys


def best_pay(t, d, p):
    top = max(d)
    free = [0] * (top + 1)
    used = [0] * (top + 1)
    for i in sorted(range(len(t)), key=lambda j: d[j]):
        need, due, pay = t[i], d[i], p[i]  # viz: order
        for x in range(due, need - 1, -1):
            if used[x - need] + pay > used[x]:
                used[x] = used[x - need] + pay
        if need <= due:
            used = [u if u > f + pay else f + pay for u, f in zip(used, free)]
        for x in range(due, need - 1, -1):
            if free[x - need] + pay > free[x]:
                free[x] = free[x - need] + pay
    return max(max(free), max(used))


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(best_pay(data[1:3 * n + 1:3], data[2:3 * n + 1:3], data[3:3 * n + 1:3]))


main()
