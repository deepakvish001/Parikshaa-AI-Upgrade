import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, s = data[0], data[1:]

    def go(i, a, b, used):
        if i == n:
            return used if a == b else 0
        return max(go(i + 1, a, b, used), go(i + 1, a + s[i], b, used + 1), go(i + 1, a, b + s[i], used + 1))

    print(go(0, 0, 0, 0))


main()
