import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, t, w = data[0], data[1], data[2:]

    def go(i, used):
        if i >= n:
            return used
        best = go(i + 1, used)
        if used + w[i] <= t:
            best = max(best, go(i + 2, used + w[i]))
        return best

    print(go(0, 0))


main()
