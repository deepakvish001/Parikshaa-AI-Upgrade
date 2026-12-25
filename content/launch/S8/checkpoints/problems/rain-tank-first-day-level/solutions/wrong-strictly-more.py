import sys


def first_days(change, asks):
    peak = []
    balance = 0
    best = 0
    for delta in change:
        balance += delta
        best = max(best, balance)
        peak.append(best)  # viz: day
    answers = []
    for x in asks:
        at = bisect.bisect_right(peak, x)  # viz: ask
        answers.append(at + 1 if at < len(peak) else -1)
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(*first_days(data[2:2 + n], data[2 + n:]))


import bisect

main()
