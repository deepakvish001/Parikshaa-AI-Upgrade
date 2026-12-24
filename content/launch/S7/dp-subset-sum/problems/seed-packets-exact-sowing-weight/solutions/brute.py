import sys


def main():
    data = sys.stdin.read().split()
    n, t = int(data[0]), int(data[1])
    w = [int(x) for x in data[2:]]

    def go(i, left):
        if i == n:
            return left == 0
        return go(i + 1, left) or go(i + 1, left - w[i])

    print("yes" if go(0, t) else "no")


main()
