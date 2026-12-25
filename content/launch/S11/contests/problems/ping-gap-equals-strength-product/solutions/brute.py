import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:]]
    total = 0
    for i in range(n):
        for j in range(i + 1, n):
            if a[i] * a[j] == j - i:
                total += 1
    print(total)


main()
