import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[0], data[1]
    cards = data[2:2 + n]
    mult = data[2 + n:]
    left, right, total = 0, n - 1, 0
    for k in mult:
        if k * cards[left] >= k * cards[right]:
            total += k * cards[left]
            left += 1
        else:
            total += k * cards[right]
            right -= 1
    print(total)


main()
