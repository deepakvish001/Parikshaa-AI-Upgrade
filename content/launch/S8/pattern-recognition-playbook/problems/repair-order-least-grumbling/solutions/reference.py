import sys


def least_grumbling(t, w):
    jobs = sorted(zip(t, w), key=lambda job: job[0] / job[1])
    after = sum(w)
    clock = total = best = 0
    for minutes, weight in jobs:
        clock += minutes
        after -= weight
        total += weight * clock
        best = max(best, weight * clock + minutes * after)  # viz: phone
    return total - best


def main():
    d = list(map(int, sys.stdin.read().split()))
    print(least_grumbling(d[1::2], d[2::2]))


main()
