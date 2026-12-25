import sys


def count_pairs(n, w, d, amount):
    seen = [0] * d
    total = 0
    for j in range(n):
        if j > w:
            seen[amount[j - w - 1] % d] -= 1
        r = amount[j] % d
        need = (d - r) % d
        if d - r < d:
            total += seen[need]  # viz: pay
        seen[r] += 1
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, w, d = data[0], data[1], data[2]
    print(count_pairs(n, w, d, data[3:]))


main()
