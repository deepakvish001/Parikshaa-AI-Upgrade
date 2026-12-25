import sys
from bisect import bisect_right


def shift_splits(bill):
    # Return the number of ways modulo 1000000007.
    mod = 1000000007
    ways = 1
    starts, sums, high = [], [0], []
    for i in range(len(bill)):
        x = bill[i]
        while starts and bill[starts[-1]] >= x:
            starts.pop()
            sums.pop()
        starts.append(i)
        sums.append((sums[-1] + ways) % mod)  # viz: open
        while high and bill[high[-1]] <= x:
            high.pop()
        wall = high[-1] if high else -1
        high.append(i)
        cut = bisect_right(starts, wall)
        ways = (sums[-1] - sums[cut]) % mod  # viz: count
    return ways


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(shift_splits(data[1:]))


main()
