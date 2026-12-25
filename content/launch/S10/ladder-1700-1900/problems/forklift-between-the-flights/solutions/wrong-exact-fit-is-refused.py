import sys
from bisect import bisect_right


def earliest_finish(t, blocks):
    n = len(t)
    starts = [0] + [e for s, e in blocks]
    ends = [s for s, e in blocks] + [10**18]
    gaps = len(ends)
    jump = []
    for need in t:
        row = [gaps - 1] * (gaps + 1)
        for g in range(gaps - 1, -1, -1):
            row[g] = g if ends[g] - starts[g] >= need else row[g + 1]
        jump.append(row)
    best = [-1] * (1 << n)
    best[0] = 0
    for mask in range((1 << n) - 1):
        now = best[mask]  # viz: set
        first = bisect_right(ends, now)
        start = max(now, starts[first])
        end = ends[first]
        for i in range(n):
            if not mask >> i & 1:
                done = start + t[i]
                if done >= end:
                    done = starts[jump[i][first + 1]] + t[i]
                if best[mask | 1 << i] < 0 or done < best[mask | 1 << i]:
                    best[mask | 1 << i] = done
    return best[-1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    t = data[2:2 + n]
    blocks = list(zip(data[2 + n::2], data[3 + n::2]))
    print(earliest_finish(t, blocks))


main()
