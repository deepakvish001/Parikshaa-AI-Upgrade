import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    k, use = data[1], data[2:]
    print(sum(1 for i in range(1, len(use)) if use[i] - use[i - 1] > k))


main()
