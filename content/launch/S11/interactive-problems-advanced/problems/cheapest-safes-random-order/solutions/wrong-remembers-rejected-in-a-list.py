import sys
import random
from bisect import insort

S = []
STATE = [0, 0]


def ask(i, c):
    STATE[0] += 1
    if STATE[0] > STATE[1]:
        print("Too many questions")
        sys.exit(0)
    return c >= S[i - 1]


def cheapest_safes(m, k):
    order = list(range(1, m + 1))
    random.Random(771).shuffle(order)
    best = []
    seen = []
    for i in order:
        if i in seen:
            continue
        seen.append(i)
        cap = 10**9
        if len(best) == k:
            worst, who = best[-1]
            cap = worst if i < who else worst - 1
            if cap < 1 or not ask(i, cap):  # viz: test
                continue
        lo, hi = 1, cap
        while lo < hi:
            mid = (lo + hi) // 2
            if ask(i, mid):
                hi = mid
            else:
                lo = mid + 1
        insort(best, (lo, i))  # viz: keep
        del best[k:]
    return [i for s, i in best]


def main():
    data = sys.stdin.read().split()
    m, k = int(data[0]), int(data[1])
    S.extend(int(x) for x in data[2:2 + m])
    STATE[1] = m + 40000
    print(*cheapest_safes(m, k))


main()
