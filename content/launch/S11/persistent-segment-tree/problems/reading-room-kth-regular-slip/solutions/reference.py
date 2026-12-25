import sys


def regular_slip(n, a, q, l, k):
    # a[0..n-1] are the reader numbers; question i is l[i], k[i]. Return the slip numbers.
    left, right, num = [0], [0], [0]

    def add(old, pos, step):
        top = len(num)
        lo, hi = 1, n
        while True:
            node = len(num)
            num.append(num[old] + step)
            left.append(left[old])
            right.append(right[old])
            if lo == hi:
                return top
            mid = (lo + hi) // 2
            if pos <= mid:
                left[node], old, hi = node + 1, left[old], mid
            else:
                right[node], old, lo = node + 1, right[old], mid + 1

    after = [0] * (n + 2)
    seen = [0] * (n + 1)
    root = [0] * (n + 2)
    for i in range(n, 0, -1):
        reader = a[i - 1]
        second = after[i] = seen[reader]
        seen[reader] = i
        version = root[i + 1]
        if second:
            version = add(version, second, 1)
            if after[second]:
                version = add(version, after[second], -1)
        root[i] = version
    answers = []
    for i in range(q):
        node, need = root[l[i]], k[i]
        if num[node] < need:
            answers.append(-1)
            continue
        lo, hi = 1, n
        while lo < hi:
            mid = (lo + hi) // 2
            here = num[left[node]]
            if need <= here:
                node, hi = left[node], mid
            else:
                need -= here
                node, lo = right[node], mid + 1
        answers.append(lo)  # viz: found
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    rest = data[2 + n:]
    for x in regular_slip(n, data[2:2 + n], q, rest[0::2], rest[1::2]):
        print(x)


main()
