import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:]]
    total = 0
    for i, x in enumerate(a):
        for v in range(1, (n - 1) // x + 1):
            j = i + x * v
            if j < n and a[j] == v:
                total += 1
    print(total)


main()
