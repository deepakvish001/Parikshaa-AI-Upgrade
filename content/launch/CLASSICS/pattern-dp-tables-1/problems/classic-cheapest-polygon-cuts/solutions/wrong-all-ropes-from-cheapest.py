import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    w = data[1:]
    low = w.index(min(w))
    w = w[low:] + w[:low]
    print(sum(w[0] * w[i] * w[i + 1] for i in range(1, len(w) - 1)))


main()
