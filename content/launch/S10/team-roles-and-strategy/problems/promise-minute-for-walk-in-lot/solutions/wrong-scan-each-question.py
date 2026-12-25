import sys


def promise_times(d, c, xs):
    # d[i], c[i]: minutes and cut-off of old lot i+1. Return the smallest promise for each x, or -1.
    from bisect import bisect_left
    n = len(d)
    lots = sorted(zip(c, d))
    done = [0] * (n + 1)
    for i, (cut, need) in enumerate(lots):
        done[i + 1] = done[i] + need
    low = [10**18] * (n + 1)
    for i in range(n - 1, -1, -1):
        low[i] = min(low[i + 1], lots[i][0] - done[i + 1])  # viz: spare
    if low[0] < 0:
        return [-1] * len(xs)
    answer = []
    for x in xs:
        k = 0
        for i in range(n + 1):
            if low[i] >= x:
                k = i
                break
        answer.append(done[k] + x)  # viz: ask
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(*promise_times(data[2:2 + n], data[2 + n:2 + 2 * n], data[2 + 2 * n:]))


main()
