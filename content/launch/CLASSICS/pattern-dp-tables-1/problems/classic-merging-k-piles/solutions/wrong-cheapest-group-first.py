import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, row = data[0], data[1], data[2:]
    if (n - 1) % (k - 1) != 0:
        print(-1)
        return
    total = 0
    while len(row) > 1:
        poured, i = min((sum(row[i:i + k]), i) for i in range(len(row) - k + 1))
        total += poured
        row[i:i + k] = [poured]
    print(total)


main()
