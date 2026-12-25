import sys


def routes(h, w, p, q):
    # Walk from (0, 0) to (h, w) through (p, q), only down or right. Return the count mod 1000000007.
    mod = 1000000007
    ways = [0] * (w + 1)
    ways[0] = 1
    for i in range(h + 1):
        for j in range(w + 1):
            if not (i <= p and j <= q or i >= p and j >= q):
                ways[j] = 0
            elif j > 0:
                ways[j] = (ways[j] + ways[j - 1]) % mod  # viz: cell
    return ways[w]


def main():
    h, w, p, q = [int(x) for x in sys.stdin.read().split()]
    print(routes(h, w, p, q))


main()
