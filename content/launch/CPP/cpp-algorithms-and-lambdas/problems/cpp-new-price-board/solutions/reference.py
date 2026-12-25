import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, p = data[0], data[1]
    new = []
    for i in range(n):
        v = data[2 + i] + data[2 + n + i]
        new.append(v if v > 1 else 1)
    print(*new)
    taxed = []
    for v in new:
        whole, rest = divmod(v * (100 + p), 100)
        taxed.append(whole + (1 if rest else 0))
    print(*taxed)


main()
