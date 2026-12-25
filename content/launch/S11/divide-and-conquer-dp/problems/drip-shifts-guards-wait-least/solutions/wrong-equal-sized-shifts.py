import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    t = sorted(int(x) for x in data[2:])
    total = 0
    at = 0
    for i in range(k):
        size = n // k + (1 if i < n % k else 0)
        total += size * sum(t[at:at + size])
        at += size
    print(total)


main()
