import sys
from bisect import bisect_right


def best_earning(c, samples):
    # samples[i] = (t, x, d, v). Return the largest earning.
    items = sorted(samples, key=lambda s: (s[2], s[0]))
    n = len(items)
    xs = [s[1] for s in items]
    gain = [0] * n  # the most the robot can bring along to item i
    best = [0] * n  # the most it has after item i

    def sweep(line, mid, sign):
        # walks to larger sign * x; keys and tops grow together
        keys, tops = [-(10**9)], [0]
        for i in line:
            key = sign * xs[i]
            at = bisect_right(keys, key)
            if i >= mid:
                got = tops[at - 1] - c * key
                if at > 1 and got > gain[i]:
                    gain[i] = got
            else:
                top = best[i] + c * key
                if at > 1 and tops[at - 1] >= top:
                    continue
                end = at
                while end < len(tops) and tops[end] <= top:
                    end += 1
                keys[at:end] = [key]
                tops[at:end] = [top]

    def solve(lo, hi, ahead, behind):
        # ahead: the items lo..hi-1 by t - x, behind: by t + x
        if hi - lo == 1:
            best[lo] = gain[lo] + items[lo][3]  # viz: take
            return
        mid = (lo + hi) // 2
        solve(lo, mid, [i for i in ahead if i < mid], [i for i in behind if i < mid])
        solve(mid, hi, [i for i in ahead if i >= mid], [i for i in behind if i >= mid])
        sweep(ahead, mid, 1)
        sweep(behind, mid, -1)
        for i in range(mid, hi):
            best[i] = gain[i] + items[i][3]

    solve(0, n, sorted(range(n), key=lambda i: items[i][0] - xs[i]), sorted(range(n), key=lambda i: items[i][0] + xs[i]))
    return max(best)


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    print(best_earning(data[1], list(zip(data[2::4], data[3::4], data[4::4], data[5::4]))))


main()
