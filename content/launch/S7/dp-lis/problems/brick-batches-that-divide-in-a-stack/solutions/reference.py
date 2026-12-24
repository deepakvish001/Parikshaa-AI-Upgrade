import sys


def most_bricks(n, s):
    # Return the largest total of one pallet.
    top = max(s)
    count = [0] * (top + 1)
    for x in s:
        count[x] += 1
    best = [0] * (top + 1)
    for v in range(1, top + 1):
        if count[v]:
            best[v] += v * count[v]  # viz: take
            total = best[v]
            for m in range(2 * v, top + 1, v):
                if total > best[m]:
                    best[m] = total
    return max(best)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(most_bricks(data[0], data[1:]))


main()
