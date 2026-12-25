import sys


def count_pairs(n, d, x, r):
    # x and r are 0-based lists of length n. Return the number of pairs that can talk.
    order = sorted(range(n), key=lambda i: x[i])
    pos = [x[i] for i in order]
    tree = [0] * (n + 1)

    def change(k, v):
        while k <= n:
            tree[k] += v
            k += k & -k

    def upto(k):
        s = 0
        while k:
            s += tree[k]
            k &= k - 1
        return s

    ends = sorted((pos[k] + r[order[k]], k) for k in range(n) if r[order[k]] >= d)
    added = gone = total = 0
    for j in order:
        here = x[j]
        while added < n and pos[added] <= here - d:
            if r[order[added]] >= d:
                change(added + 1, 1)  # viz: on
            added += 1
        while gone < len(ends) and ends[gone][0] <= here:
            change(ends[gone][1] + 1, -1)  # viz: off
            gone += 1
        first = bisect_left(pos, here - r[j])
        if first < added:
            total += upto(added) - upto(first)  # viz: ask
    return total


def main():
    data = sys.stdin.read().split()
    n, d = int(data[0]), int(data[1])
    x = [int(v) for v in data[2::2]]
    r = [int(v) for v in data[3::2]]
    print(count_pairs(n, d, x, r))


from bisect import bisect_left

main()
