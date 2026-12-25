import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, m = data[:3]
    printers = [data[3 + 3 * i:6 + 3 * i] for i in range(n)]
    if m > 200:
        from itertools import combinations
        best = None
        for group in combinations(printers, k):
            low, high = 0, 10**19
            while high - low > 1:
                mid = (low + high) // 2
                got = 0
                for t, c, r in group:
                    full, rest = divmod(mid, c * t + r)
                    got += full * c + min(c, rest // t)
                if got >= m:
                    high = mid
                else:
                    low = mid
            if best is None or high < best:
                best = high
        print(best)
        return
    made = [0] * n
    run = [0] * n
    spent = [0] * n
    resting = [0] * n
    minute = 0
    while True:
        minute += 1
        for i, (t, c, r) in enumerate(printers):
            if resting[i] > 0:
                resting[i] -= 1
                continue
            spent[i] += 1
            if spent[i] == t:
                spent[i] = 0
                made[i] += 1
                run[i] += 1
                if run[i] == c:
                    run[i] = 0
                    resting[i] = r
        if sum(sorted(made, reverse=True)[:k]) >= m:
            print(minute)
            return


main()
