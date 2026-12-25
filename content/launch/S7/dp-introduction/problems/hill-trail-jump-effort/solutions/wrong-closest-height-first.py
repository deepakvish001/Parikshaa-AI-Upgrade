import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    k, h = data[1], data[2:]
    i, total = 0, 0
    while i < len(h) - 1:
        j = min(range(i + 1, min(len(h), i + k + 1)), key=lambda c: (abs(h[c] - h[i]), -c))
        total += abs(h[j] - h[i])
        i = j
    print(total)


main()
