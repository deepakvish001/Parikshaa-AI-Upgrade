import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, left = data[0], data[1]
    q = [data[2 + 4 * i:6 + 4 * i] for i in range(n)]
    q.sort(key=lambda t: t[2] / t[1] + t[3])
    total = 0
    for lo, hi, fee, rate in q:
        if left <= 0:
            break
        x = max(lo, min(hi, left))
        total += fee + rate * x
        left -= x
    print(total if left <= 0 else -1)


main()
