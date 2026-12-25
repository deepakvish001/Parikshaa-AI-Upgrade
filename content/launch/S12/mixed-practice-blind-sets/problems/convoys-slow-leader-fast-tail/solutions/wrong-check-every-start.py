import sys
from bisect import bisect_right


def count_cuts(s):
    # Return the number of valid ways modulo 1000000007.
    mod = 1000000007
    ways = 1
    starts, sums, faster = [], [0], []
    for i, v in enumerate(s):
        while faster and s[faster[-1]] <= v:
            faster.pop()
        wall = faster[-1] if faster else -1
        faster.append(i)
        while starts and s[starts[-1]] > v:
            starts.pop()
            sums.pop()
        starts.append(i)
        sums.append((sums[-1] + ways) % mod)
        total = 0
        for j in range(len(starts)):
            if starts[j] > wall:
                total += sums[j + 1] - sums[j]
        ways = total % mod
    return ways


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(count_cuts(data[1:]))


main()
