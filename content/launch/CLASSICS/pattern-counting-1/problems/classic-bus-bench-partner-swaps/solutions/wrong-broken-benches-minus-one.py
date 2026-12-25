import sys


def main():
    data = sys.stdin.read().split()
    a = [int(x) for x in data[1:]]
    bad = sum(1 for i in range(0, len(a), 2) if (a[i] + 1) // 2 != (a[i + 1] + 1) // 2)
    print(max(0, bad - 1))


main()
