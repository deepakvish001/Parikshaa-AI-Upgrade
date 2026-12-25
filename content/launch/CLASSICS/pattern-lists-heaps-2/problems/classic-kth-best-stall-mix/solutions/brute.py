import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k = data[0], data[1]
    sums = [0]
    for x in data[2:]:
        sums = sums + [s + x for s in sums]
    sums.sort(reverse=True)
    print(sums[k - 1])


main()
