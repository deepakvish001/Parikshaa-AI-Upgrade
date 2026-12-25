import sys


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    n, k, a = data[0], data[1], data[2:]
    total = 0
    for i in range(n):
        have = {}
        for j in range(i, n):
            have[a[j]] = have.get(a[j], 0) + 1
            for many in have.values():
                if many * k >= j - i + 1:
                    total += 1
    print(total)


main()
