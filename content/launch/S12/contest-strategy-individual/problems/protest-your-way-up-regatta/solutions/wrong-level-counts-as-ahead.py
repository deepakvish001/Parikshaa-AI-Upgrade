import sys
from bisect import bisect_right, bisect_left


def fewest_protests(score, gain, place, marks, drops):
    n = len(marks)
    top = sorted(marks)
    low = sorted(m - d for m, d in zip(marks, drops))
    for k in range(n + 1):
        mine = score + k * gain
        level = bisect_left(top, mine)
        above = n - level
        fixable = bisect_right(low, mine) - level
        if above - min(fixable, k) <= place - 1:  # viz: try
            return k
    return -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, score, gain, place = data[:4]
    print(fewest_protests(score, gain, place, data[4::2], data[5::2]))


main()
