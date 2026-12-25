import sys


def main():
    data = sys.stdin.read().split()
    k = int(data[0])
    c = [int(v) for v in data[1:]]
    total = 0

    def go(i, high):
        nonlocal total
        if i == k:
            total += high
            return
        for note in range(1, c[i] + 1):
            go(i + 1, max(high, note))

    go(0, 0)
    print(total % 1000000007)


main()
