import sys


def fewest_marks(s, t, k):
    n, m = len(s), len(t)
    goal = n - m
    if abs(goal) > k:
        return -1

    def slide(x, y):
        limit = min(n - x, m - y)
        got, step = 0, 16
        while got < limit:
            take = min(step, limit - got)
            if s[x + got : x + got + take] == t[y + got : y + got + take]:
                got += take
                step *= 2
            elif take == 1:
                break
            else:
                step = take // 2
        return x + got

    none = -(10**9)
    last = {0: slide(0, 0)}
    if goal == 0 and last[0] == n:
        return 0
    for e in range(1, k + 1):
        now = {}
        for d in range(-e, e + 1):
            if d < -m or d > n:
                continue
            here = last.get(d, none)
            x = max(here + 1, last.get(d - 1, none) + 1, last.get(d + 1, none))
            if here >= 0:
                y = here - d
                if here + 1 < n and y + 1 < m and s[here] == t[y + 1] and s[here + 1] == t[y]:
                    x = max(x, here + 2)
            x = min(x, n, m + d)
            if x < 0 or x < d:
                continue
            now[d] = slide(x, x - d)  # viz: reach
        last = now
        if last.get(goal, none) == n:
            return e  # viz: done
    return -1


def main():
    data = sys.stdin.read().split()
    print(fewest_marks(data[1], data[2], int(data[0])))


main()
