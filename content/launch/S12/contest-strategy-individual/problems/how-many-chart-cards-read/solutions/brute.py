import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, limit = data[:2]
    read, solve = data[2::2], data[3::2]
    best = (0, 0, 0)
    clock = 0
    for k in range(1, n + 1):
        clock += read[k - 1]
        minute, count, penalty = clock, 0, 0
        for s in sorted(solve[:k]):
            if minute + s > limit:
                break
            minute += s
            count += 1
            penalty += minute
        if count and (count > best[0] or (count == best[0] and penalty < best[1])):
            best = (count, penalty, k)
    print(*best)


main()
