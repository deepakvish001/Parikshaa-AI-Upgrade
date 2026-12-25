import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, d, m = data[0], data[1], data[2]
    a = data[3:]
    total = 0
    for i in range(n):
        high = low = a[i]
        for j in range(i, n):
            high = max(high, a[j])
            low = min(low, a[j])
            if high - low > d:
                break
            if j - i + 1 >= m:
                total += 1
    print(total)


main()
