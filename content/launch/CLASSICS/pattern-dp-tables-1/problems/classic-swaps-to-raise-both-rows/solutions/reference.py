import sys


def min_swaps(n, front, back):
    # Return the fewest swaps, or -1.
    INF = 10**9
    keep, swap = 0, 1
    for i in range(1, n):
        new_keep, new_swap = INF, INF
        if front[i] > front[i - 1] and back[i] > back[i - 1]:
            new_keep, new_swap = keep, swap + 1
        if front[i] > back[i - 1] and back[i] > front[i - 1]:
            new_keep = min(new_keep, swap)
            new_swap = min(new_swap, keep + 1)
        keep, swap = new_keep, new_swap  # viz: place
    best = min(keep, swap)
    return best if best < INF else -1


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    front = [int(x) for x in data[1:n + 1]]
    back = [int(x) for x in data[n + 1:]]
    print(min_swaps(n, front, back))


main()
