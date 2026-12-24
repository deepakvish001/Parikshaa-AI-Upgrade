import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, L, sizes = data[0], data[1], data[2:]

    def go(left, last):
        if left == 0:
            return 1
        return sum(go(left - sizes[i], i) for i in range(n) if i != last and sizes[i] <= left)

    print(go(L, -1) % 1000000007)


main()
