import sys


def longest_climb(score, G, D):
    size = 1
    while size <= max(score):
        size *= 2
    tree = [0] * (2 * size)
    best = [0] * len(score)
    longest = 0
    for i, x in enumerate(score):
        if i >= G:
            at, value = size + score[i - G], best[i - G]
            while at and tree[at] < value:
                tree[at] = value
                at //= 2
        lo, hi, found = size + max(0, x - D + 1), size + x, 0
        while lo < hi:
            if lo & 1:
                found = max(found, tree[lo])
                lo += 1
            if hi & 1:
                hi -= 1
                found = max(found, tree[hi])
            lo //= 2
            hi //= 2
        best[i] = found + 1
        longest = max(longest, best[i])  # viz: match
    return longest


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(longest_climb(data[3:], data[1], data[2]))


main()
