import sys


def winning_plucks(k, a):
    # a[i] is the number of flowers in bed i. Return (count, smallest).
    total = 0
    for x in a:
        total ^= x % (k + 1)
    count, least = 0, 0
    for i, x in enumerate(a):
        g = x % (k + 1)
        t = g ^ total
        if total == 0 or t > k:  # viz: bed
            continue
        r = g - t if t < g else g + k + 1 - t
        if r > x:
            continue
        count += 1
        if least == 0 or r < least:
            least = r
    return count, least


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    print(*winning_plucks(k, [int(x) for x in data[2:]]))


main()
