import sys


def best_timetable(n, score, before):
    dp = [-1] * (1 << n)
    dp[0] = 0
    papers = [(p, 1 << p, before[p], score[p]) for p in range(n)]
    for mask in range((1 << n) - 1):
        here = dp[mask]
        if here < 0:
            continue
        day = bin(mask).count("1")
        for p, bit, need, row in papers:
            if mask & bit or need & mask != need:
                continue
            total = here + row[day]  # viz: hold
            if total > dp[mask | bit]:
                dp[mask | bit] = total
    return dp[-1]


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m = d[0], d[1]
    score = [d[2 + i * n:2 + (i + 1) * n] for i in range(n)]
    before = [0] * n
    at = 2 + n * n
    for _ in range(m):
        before[d[at + 1] - 1] |= 1 << (d[at] - 1)
        at += 2
    print(best_timetable(n, score, before))


main()
