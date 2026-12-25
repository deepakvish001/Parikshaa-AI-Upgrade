import sys


def best_pay(m, e):
    free, late = 0, 0
    for i in range(len(m)):
        nfree = max(late, free + m[i])
        nlate = max(free, late) + e[i]
        free, late = nfree, nlate  # viz: day
    return max(free, late)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(best_pay(data[1:n + 1], data[n + 1:]))


main()
