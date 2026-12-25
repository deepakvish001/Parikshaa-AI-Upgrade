import sys


def main():
    data = sys.stdin.read().split()
    for at in range(1, 4 * int(data[0]), 4):
        n, m, a, b = (int(x) for x in data[at:at + 4])
        k = min(n, max(1, 20000000 // (4 * int(data[0])) // 10))
        k = min(k, 2000)
        seen = sum(1 for i in range(1, k + 1) if a * i % m < b * i % m)
        print(seen * n // k)


main()
