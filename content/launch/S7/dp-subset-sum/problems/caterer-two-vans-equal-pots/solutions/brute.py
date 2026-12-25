import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    w = [int(x) for x in data[1:]]
    total = sum(w)

    def go(i, left, load):
        if left == 0:
            return abs(total - 2 * load)
        if n - i < left:
            return 10 ** 9
        return min(go(i + 1, left, load), go(i + 1, left - 1, load + w[i]))

    print(go(0, n // 2, 0))


main()
