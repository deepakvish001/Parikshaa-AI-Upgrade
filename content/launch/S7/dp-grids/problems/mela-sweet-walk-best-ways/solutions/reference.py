import sys


def best_walks(sweets):
    # sweets[i][j] is the stall in row i, column j. Return (best total, walks modulo 10^9+7).
    m = len(sweets[0])
    best = [-1] * m
    ways = [0] * m
    for i, row in enumerate(sweets):
        for j in range(m):
            if i == 0 and j == 0:
                top, count = 0, 1
            else:
                top, count = best[j], ways[j]
                if j > 0 and best[j - 1] > top:
                    top, count = best[j - 1], ways[j - 1]
                elif j > 0 and best[j - 1] == top:
                    count = (count + ways[j - 1]) % 1000000007
            best[j], ways[j] = top + row[j], count  # viz: stall
    return best[-1], ways[-1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    sweets = [data[2 + i * m: 2 + (i + 1) * m] for i in range(n)]
    print(*best_walks(sweets))


main()
