import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    units = [int(x) for x in data[2:2 + n]]
    supplier = [int(x) for x in data[2 + n:2 + 2 * n]]
    total = 0
    for i in range(n):
        for j in range(i + 1, n):
            if supplier[i] != supplier[j] and (units[i] + units[j]) % k == 0:
                total += 1
    print(total)


main()
