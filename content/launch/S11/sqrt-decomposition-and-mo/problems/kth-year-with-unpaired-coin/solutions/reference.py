import sys
from math import isqrt


def unpaired_years(year, l, r, k):
    # Question j is trays l[j] .. r[j] (from 1) and the number k[j]. Return one answer for each.
    size = 316
    n, q = len(year), len(l)
    width = n // (isqrt(q) + 1) + 1
    keys = []
    for i in range(q):
        block = (l[i] - 1) // width
        end = r[i] - 1
        if block % 2:
            end = n - 1 - end
        keys.append((block * n + end) * q + i)
    keys.sort()
    odd = bytearray(100001)
    count = [0] * (100000 // size + 1)

    def flip(part):
        for y in part:
            if odd[y]:
                odd[y] = 0
                count[y // size] -= 1
            else:
                odd[y] = 1
                count[y // size] += 1

    out = [0] * q
    left, right = 0, -1
    for key in keys:
        i = key % q
        a, b = l[i] - 1, r[i] - 1
        if a < left:
            flip(year[a:left])
        elif a > left:
            flip(year[left:a])
        left = a
        if b > right:
            flip(year[right + 1:b + 1])
        elif b < right:
            flip(year[b + 1:right + 1])
        right = b
        need, found = k[i], -1
        for block, inside in enumerate(count):
            if inside >= need:
                y = block * size - 1
                while need:
                    y += 1
                    need -= odd[y]
                found = y
                break
            need -= inside
        out[i] = found  # viz: ask
    return out


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    year = [next(data) for _ in range(n)]
    l, r, k = [], [], []
    for _ in range(q):
        l.append(next(data))
        r.append(next(data))
        k.append(next(data))
    print(*unpaired_years(year, l, r, k), sep="\n")


main()
