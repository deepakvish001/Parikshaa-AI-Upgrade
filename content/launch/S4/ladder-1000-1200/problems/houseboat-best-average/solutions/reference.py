import sys
from itertools import accumulate, repeat
from operator import ge, sub


def reachable(P, n, k, m):
    # Is there a stretch of at least k days with average >= m?
    # Subtract m from every day: then the question is "is there a stretch of at least k days
    # with total >= 0". With Q[i] = P[i] - m * i, the days j + 1 .. i total Q[i] - Q[j], so we
    # need some i >= k and j <= i - k with Q[i] >= Q[j], that is Q[i] >= min(Q[0..i - k]).
    steps = range(0, m * (n + 1), m) if m != 0 else repeat(0, n + 1)
    Q = list(map(sub, P, steps))
    low = accumulate(Q[:n - k + 1], min)  # low[t] = min(Q[0..t])
    return any(map(ge, Q[k:], low))  # Q[t + k] against min(Q[0..t])


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    p = [int(x) for x in data[2:2 + n]]
    P = [0] + list(accumulate(p))  # P[i] = p[1] + ... + p[i], P[0] = 0
    # Every average lies between the smallest and the largest day, and min(p) always works.
    lo, hi = min(p), max(p)
    ans = lo
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if reachable(P, n, k, mid):
            ans = mid
            lo = mid + 1  # viz: yes
        else:
            hi = mid - 1  # viz: no
    sys.stdout.write(f"{ans}\n")  # viz: done


main()
