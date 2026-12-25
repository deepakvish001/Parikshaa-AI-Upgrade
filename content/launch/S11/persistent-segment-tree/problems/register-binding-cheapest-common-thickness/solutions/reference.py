import sys


TOP = 10 ** 6


def best_thickness(n, a, q, l, r, u, d):
    # a[0..n-1] are the pages; question i is l[i], r[i] (from 1), u[i], d[i]. Return a list of (T, cost).
    left, right, num, total = [0], [0], [0], [0]
    root = [0]
    for x in a:
        old = root[-1]
        root.append(len(num))
        lo, hi = 1, TOP
        while True:
            node = len(num)
            num.append(num[old] + 1)
            total.append(total[old] + x)
            left.append(left[old])
            right.append(right[old])
            if lo == hi:
                break
            mid = (lo + hi) // 2
            if x <= mid:
                left[node], old, hi = node + 1, left[old], mid
            else:
                right[node], old, lo = node + 1, right[old], mid + 1
    answers = []
    for i in range(q):
        high, low = root[r[i]], root[l[i] - 1]
        size = r[i] - l[i] + 1
        whole = total[high] - total[low]
        k = (d[i] * size + u[i] + d[i] - 1) // (u[i] + d[i])  # viz: rank
        count = add = 0
        lo, hi = 1, TOP
        while lo < hi:
            mid = (lo + hi) // 2
            here = num[left[high]] - num[left[low]]
            if k <= here:
                high, low, hi = left[high], left[low], mid
            else:
                k -= here
                count += here
                add += total[left[high]] - total[left[low]]
                high, low, lo = right[high], right[low], mid + 1
        same = num[high] - num[low]
        count += same
        add += same * lo
        cost = u[i] * (lo * count - add) + d[i] * (whole - add - lo * (size - count))
        answers.append((lo, cost))
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    rest = data[2 + n:]
    for t, cost in best_thickness(n, data[2:2 + n], q, rest[0::4], rest[1::4], rest[2::4], rest[3::4]):
        print(t, cost)


main()
