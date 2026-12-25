import sys


def longest_runs(n, boss, size):
    # boss[i] and size[i] for smiths i = 1..n (boss[1] is 0). Return the n answers in a list.
    runs = [None] + [{size[i]: 1} for i in range(1, n + 1)]
    best = [1] * (n + 1)
    answer = [0] * n
    for i in range(n, 0, -1):
        answer[i - 1] = best[i]  # viz: done
        p = boss[i]
        if p == 0:
            continue
        small = runs[i]
        big = runs[p]
        if len(small) > len(big):
            small, big = big, small
        runs[p] = big
        runs[i] = None
        top = max(best[p], best[i])
        for x in small:
            if x in big:
                continue
            left = big.get(x - 1, 0)
            right = big.get(x + 1, 0)
            length = left + right + 1
            big[x] = length
            big[x - left] = length
            big[x + right] = length
            if length > top:
                top = length
        best[p] = top
    return answer


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    boss = [0, 0] + [int(x) for x in data[1:n]]
    size = [0] + [int(x) for x in data[n:]]
    print(*longest_runs(n, boss, size))


main()
