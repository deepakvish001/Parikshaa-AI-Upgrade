import sys


def sort_count(a):
    # Returns (a sorted, total regret of the pairs inside a). Merge sort: the regret of a pair with one
    # day in each half is added while the two sorted halves are merged.
    n = len(a)
    if n <= 1:
        return a, 0
    m = n // 2
    left, x = sort_count(a[:m])
    right, y = sort_count(a[m:])
    tot = x + y
    nl = len(left)
    ls = sum(left)  # sum of the left values not yet moved to the output
    i = 0
    out = []
    for r in right:
        while i < nl and left[i] <= r:
            ls -= left[i]
            out.append(left[i])
            i += 1
        # left[i..] are all bigger than r: each pair regrets left[k] - r
        tot += ls - (nl - i) * r  # viz: add
        out.append(r)
    out.extend(left[i:])
    return out, tot  # viz: merged


def total_regret(p):
    return sort_count(p)[1]


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    p = [int(v) for v in data[1:1 + n]]
    print(total_regret(p))


main()
