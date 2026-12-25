import sys


def load_pairs(w, cap, gap):
    # Return the number of pairs with sum at most cap and difference at least gap.
    a = sorted(w)
    n = len(a)
    lo = 0
    hi = n
    pairs = 0
    for i in range(n):
        while lo < n and a[lo] < a[i] + gap:
            lo += 1
        while hi > 0 and a[hi - 1] > cap - a[i]:
            hi -= 1
        start = max(lo, i + 1)
        if hi >= i:
            pairs += hi - start
    return pairs


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(load_pairs(data[3:], data[1], data[2]))


main()
