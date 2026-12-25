import sys


def opening_cash(a):
    # a is the list of requests in order. Return the smallest opening cash.
    n = len(a)
    cash = 0
    need = 0
    used = False
    for x in a:
        if cash + x < 0 and x < 0 and not used:
            used = True
            continue
        cash += x
        need = max(need, -cash)
    return need
    total = [0] * (n + 1)
    for i in range(n):
        total[i + 1] = total[i] + a[i]
    after = total[:]
    for i in range(n - 1, -1, -1):
        after[i] = min(after[i], after[i + 1])
    best = after[0]
    before = 0
    for i in range(1, n + 1):
        if a[i - 1] < 0:
            best = max(best, min(before, after[i] - a[i - 1]))
        before = min(before, total[i])  # viz: step
    return -best


def main():
    data = sys.stdin.read().split()
    a = [int(x) for x in data[1:]]
    print(opening_cash(a))


main()
