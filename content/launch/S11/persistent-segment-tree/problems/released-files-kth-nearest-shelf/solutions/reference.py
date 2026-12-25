import sys


def walk_distance(n, y, q, p, year, k):
    # y[0..n-1] are the years; visitor i is p[i], year[i], k[i]. Return the reaches.
    left, right, num = [0], [0], [0]
    order = sorted(range(n), key=lambda i: y[i])
    years = [y[i] for i in order]
    root = [0]
    for i in order:
        pos = i + 1
        old = root[-1]
        root.append(len(num))
        lo, hi = 1, n
        while True:
            node = len(num)
            num.append(num[old] + 1)
            left.append(left[old])
            right.append(right[old])
            if lo == hi:
                break
            mid = (lo + hi) // 2
            if pos <= mid:
                left[node], old, hi = node + 1, left[old], mid
            else:
                right[node], old, lo = node + 1, right[old], mid + 1

    def upto(node, end):
        if end >= n:
            return num[node]
        if end <= 0:
            return 0
        lo, hi, found = 1, n, 0
        while lo < hi:
            mid = (lo + hi) // 2
            if end <= mid:
                node, hi = left[node], mid
            else:
                found += num[left[node]]
                node, lo = right[node], mid + 1
        return found + num[node]

    answers = []
    for i in range(q):
        version = root[bisect.bisect_right(years, year[i])]
        here, need = p[i], k[i]
        if num[version] < need:
            answers.append(-1)
            continue
        low, high = 0, n - 1
        while low < high:
            d = (low + high) // 2
            if upto(version, here + d) - upto(version, here - d - 1) >= need:  # viz: probe
                high = d
            else:
                low = d + 1
        answers.append(low)
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    rest = data[2 + n:]
    for x in walk_distance(n, data[2:2 + n], q, rest[0::3], rest[1::3], rest[2::3]):
        print(x)


import bisect

main()
