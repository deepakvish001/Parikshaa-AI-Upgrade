import sys


def total_difference(n, m, w, kit):
    total = 0
    for b in range(m):
        c = sum(x >> b & 1 for x in kit)
        total += w[b] * c * (n - c)  # viz: bit
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    print(total_difference(n, m, data[2:2 + m], data[2 + m:]))


main()
