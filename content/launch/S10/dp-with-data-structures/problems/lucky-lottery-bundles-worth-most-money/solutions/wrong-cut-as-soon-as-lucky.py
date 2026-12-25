import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    x = [int(t) for t in data[2:n + 2]]
    v = [int(t) for t in data[n + 2:2 * n + 2]]
    total = value = money = 0
    for i in range(n):
        value ^= x[i]
        money += v[i]
        if value >= k:
            total += money
            value = money = 0
    print(total)


main()
