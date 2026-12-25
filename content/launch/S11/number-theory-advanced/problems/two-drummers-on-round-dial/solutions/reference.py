import sys


def floor_sum(n, m, a, b):
    # sum of floor((a * i + b) / m) over 0 <= i < n
    total = 0
    while n:
        total += (n - 1) * n // 2 * (a // m)
        a %= m
        total += n * (b // m)
        b %= m
        last = a * n + b
        if last < m:
            break
        n, b, m, a = last // m, last % m, a, m
    return total


def count_behind(n, m, a, b):
    # Return how many i in 1..n have (a * i) % m < (b * i) % m.
    gap = (a - b) % m
    behind = floor_sum(n + 1, m, a, 0) - floor_sum(n + 1, m, b, 0) - floor_sum(n + 1, m, gap, 0)
    if a < b:
        behind += n * (n + 1) // 2
    return behind


def main():
    data = sys.stdin.read().split()
    answers = []
    for at in range(1, 4 * int(data[0]), 4):
        n, m, a, b = (int(x) for x in data[at:at + 4])
        answers.append(count_behind(n, m, a, b))  # viz: dial
    print("\n".join(map(str, answers)))


main()
