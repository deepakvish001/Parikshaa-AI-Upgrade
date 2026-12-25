import sys


def fewest_teams(n, width, need, kilos):
    # Return the smallest number of teams that brings at least need kg, or -1.
    base = 1 << 17
    window = []
    total = sum(kilos[:width])
    for i in range(width, n + 1):
        window.append(total)
        if i < n:
            total += kilos[i] - kilos[i - width]

    def plan(fee):
        # best score and, on a tie, the most teams; both in one number
        shift = 1 - fee * base
        dp = [0] * width
        last = 0
        for before, honey in zip(dp, window):
            take = before + honey * base + shift
            if take > last:
                last = take
            dp.append(last)
        return last // base, last % base

    if plan(0)[0] < need:
        return -1
    lo, hi = 1, max(window) + 1
    while hi - lo > 1:
        fee = (lo + hi) // 2
        score, teams = plan(fee)
        honey = score + fee * teams  # viz: try
        if honey >= need:
            lo = fee
        else:
            hi = fee
    score = plan(lo)[0]
    return (need - score + lo - 1) // lo


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    print(fewest_teams(data[0], data[1], data[2], data[3:]))


main()
