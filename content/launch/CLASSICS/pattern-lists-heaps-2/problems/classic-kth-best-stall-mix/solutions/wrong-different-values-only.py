import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k = data[0], data[1]
    sums = [0]
    for x in data[2:]:
        sums = sorted(set(sums + [s + x for s in sums]), reverse=True)[:5000]
    print(sums[min(k, len(sums)) - 1])


main()
