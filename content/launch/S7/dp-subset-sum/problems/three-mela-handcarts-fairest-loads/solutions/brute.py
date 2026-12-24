import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, w = data[0], data[1:]

    def go(i, a, b, c):
        if i == n:
            return max(a, b, c) - min(a, b, c)
        x = w[i]
        return min(go(i + 1, a + x, b, c), go(i + 1, a, b + x, c), go(i + 1, a, b, c + x))

    print(go(0, 0, 0, 0))


main()
