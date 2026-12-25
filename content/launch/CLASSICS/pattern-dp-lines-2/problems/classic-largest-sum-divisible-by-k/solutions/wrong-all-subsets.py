import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k, a = data[0], data[1], data[2:]
    sys.setrecursionlimit(300000)

    def go(i, total):
        if i == n:
            return total if total % k == 0 else 0
        return max(go(i + 1, total), go(i + 1, total + a[i]))

    print(go(0, 0))


main()
