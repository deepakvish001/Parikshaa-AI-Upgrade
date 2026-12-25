import sys


def lots_needed(s, p, t, e, d, solved, pen, targets):
    # Return, for each target rank, the fewest further lots needed, or -1.
    from bisect import bisect_left
    table = sorted((-x, y) for x, y in zip(solved, pen))
    order = sorted(d)
    ranks = []
    clock, penalty, have = t, p, s
    k = 0
    while True:
        ranks.append(1 + bisect_left(table, (-have, penalty)))  # viz: rank
        if k == len(order) or clock + order[k] > e:
            break
        clock += order[k]
        penalty += clock
        have += 1
        k += 1
    answer = []
    for r in targets:
        lo, hi = 0, len(ranks)
        while lo < hi:
            mid = (lo + hi) // 2
            if ranks[mid] <= r:
                hi = mid
            else:
                lo = mid + 1
        answer.append(lo if lo < len(ranks) else -1)  # viz: ask
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q, s, p, t, e = data[:7]
    d = data[7:7 + n]
    at = 7 + n
    solved = data[at:at + 2 * m:2]
    pen = data[at + 1:at + 2 * m:2]
    targets = data[at + 2 * m:]
    print(*lots_needed(s, p, t, e, d, solved, pen, targets))


main()
