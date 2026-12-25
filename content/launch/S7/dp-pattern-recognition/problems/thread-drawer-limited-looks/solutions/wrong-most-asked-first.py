import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, h = data[0], data[1]
    freq = data[2:]
    if n > 2 ** h - 1:
        print(-1)
        return

    def go(left, right, looks):
        if left > right:
            return 0
        room = 2 ** (looks - 1) - 1
        fits = [m for m in range(left, right + 1) if m - left <= room and right - m <= room]
        m = max(fits, key=lambda i: freq[i])
        return sum(freq[left:right + 1]) + go(left, m - 1, looks - 1) + go(m + 1, right, looks - 1)

    print(go(0, n - 1, h))


main()
