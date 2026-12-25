import sys


def narrowest_gap(a):
    b = sorted(a)
    n = len(b)
    if n <= 4:
        return 0
    left, right = 0, n - 1
    for _ in range(3):
        if b[left + 1] - b[left] > b[right] - b[right - 1]:
            left += 1
        else:
            right -= 1
    return b[right] - b[left]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(narrowest_gap(data[1:]))


main()
