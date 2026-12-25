import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    mustard, litchi = data[1:n + 1], data[n + 1:]
    best = [-1] * n
    for plan in range(1 << n):
        moves = bin((plan ^ (plan >> 1)) & ((1 << (n - 1)) - 1)).count("1")
        income = 0
        for i in range(n):
            income += litchi[i] if plan >> i & 1 else mustard[i]
        if income > best[moves]:
            best[moves] = income
    print(*best)


main()
