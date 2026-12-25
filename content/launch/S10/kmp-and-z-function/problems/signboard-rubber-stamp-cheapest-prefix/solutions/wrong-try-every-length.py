import sys


def cheapest_stamp(s, a, b):
    # Return (smallest cost, stamp length); length 0 means everything is painted.
    n = len(s)
    z = [0] * n
    left = right = 0
    for i in range(1, n):
        k = 0
        if i < right:
            k = z[i - left]
            if k > right - i:
                k = right - i
        while i + k < n and s[k] == s[i + k]:
            k += 1
        z[i] = k
        if i + k > right:
            left, right = i, i + k
    z[0] = n
    leaving = [[] for _ in range(n + 1)]
    for i in range(n):
        leaving[z[i]].append(i)
    before = list(range(-1, n))
    after = list(range(1, n + 2))
    gaps = [0] * (n + 1)
    gaps[1] = n
    wide = width = n
    best, length = n * b, 0
    for size in range(1, n + 1):
        wide -= gaps[size]
        width -= gaps[size] * size
        for i in leaving[size - 1]:
            p, q = before[i], after[i]
            for gap, sign in ((i - p, -1), (q - i, -1), (q - p, 1)):
                gaps[gap] += sign
                if gap > size:
                    wide += sign
                    width += sign * gap
            after[p] = q
            before[q] = p
        reach = painted = 0
        for i in range(n):
            if z[i] >= size:
                reach = i + size
            if i >= reach:
                painted += 1
        cost = a * size + b * painted
        if cost < best:
            best, length = cost, size
    return best, length


def main():
    data = sys.stdin.read().split()
    print(*cheapest_stamp(data[3], int(data[1]), int(data[2])))


main()
