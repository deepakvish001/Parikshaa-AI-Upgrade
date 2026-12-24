import sys


def count_bills(n, k, p):
    # Return the number of sets of boxes with total price k, modulo 1000000007.
    ways = [0] * (k + 1)
    ways[0] = 1
    top = 0
    for x in [v for v in p if v > 0]:
        for s in range(min(k, top + x), x - 1, -1):
            ways[s] = (ways[s] + ways[s - x]) % 1000000007
        top = min(k, top + x)  # viz: box
    return ways[k]


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    print(count_bills(n, k, [int(x) for x in data[2:]]))


main()
