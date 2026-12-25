import sys


def best_balance(pay, penalty, rest):
    n = len(pay)
    best = [0] * (n + 1)
    for i in range(n - 1, -1, -1):
        take = pay[i] - sum(penalty[i + 1:i + rest[i] + 1]) + best[min(n, i + rest[i] + 1)]
        best[i] = max(take, best[i + 1] - penalty[i])  # viz: day
    return best[0]


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(best_balance(data[1::3], data[2::3], data[3::3]))


main()
