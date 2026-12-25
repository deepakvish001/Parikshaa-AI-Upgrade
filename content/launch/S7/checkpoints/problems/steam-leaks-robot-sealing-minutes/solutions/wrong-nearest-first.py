import sys


def least_steam(start, pos, loss):
    open_leaks = set(range(len(pos)))
    at, time, lost = start, 0, 0
    while open_leaks:
        k = min(open_leaks, key=lambda i: (abs(pos[i] - at), i))
        time += abs(pos[k] - at) + 1
        at = pos[k]
        lost += time * loss[k]
        open_leaks.remove(k)
    return lost
    n = len(pos)
    total = [0] * (n + 1)
    for i in range(n):
        total[i + 1] = total[i] + loss[i]
    whole = total[n]
    left = [10 ** 18] * n
    after = bisect.bisect_left(pos, start)
    for i in (after,) if after < n and pos[after] == start else (after - 1, after):
        if 0 <= i < n:
            left[i] = (abs(pos[i] - start) + 1) * whole
    right = left[:]
    for size in range(2, n + 1):
        new_left, new_right = [], []
        for i in range(n - size + 1):
            j = i + size - 1
            rest = whole - (total[j + 1] - total[i + 1])
            a = left[i + 1] + (pos[i + 1] - pos[i] + 1) * rest
            b = right[i + 1] + (pos[j] - pos[i] + 1) * rest
            new_left.append(a if a < b else b)
            rest = whole - (total[j] - total[i])
            a = right[i] + (pos[j] - pos[j - 1] + 1) * rest
            b = left[i] + (pos[j] - pos[i] + 1) * rest
            new_right.append(a if a < b else b)  # viz: block
        left, right = new_left, new_right
    return min(left[0], right[0])


import bisect


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, start = data[0], data[1]
    print(least_steam(start, data[2::2][:n], data[3::2][:n]))


main()
