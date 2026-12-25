import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    money = data[2:2 + n]
    rest = data[2 + n:]
    for i in range(q):
        a = rest[3 * i] - 1
        b = rest[3 * i + 1] - 1
        x = rest[3 * i + 2]
        fine = a != b and 1 <= x <= money[a] and money[b] + x <= 500
        if fine:
            money[a] -= x
            money[b] += x
        print("OK" if fine else "NO", money[a], money[b])
    print(*money)


main()
