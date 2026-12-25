import sys


def busiest_box(s):
    n = len(s)
    t = "#" + "#".join(s) + "#"
    m = len(t)
    d = [0] * m
    change = [0] * (n + 3)
    left, right = 0, -1
    for i in range(m):
        k = 0 if i > right else min(d[left + right - i], right - i)
        while i - k - 1 >= 0 and i + k + 1 < m and t[i - k - 1] == t[i + k + 1]:
            k += 1
        d[i] = k
        if i + k > right:
            left, right = i - k, i + k
        first = (i - k) // 2
        last = first + k - 1
        half = (k + 1) // 2
        change[first] += 1
        change[first] -= 1
        if k:
            change[first] += 1
            change[first + 1] -= 1
            change[last + 1] -= 1
            change[last + 2] += 1
    slope = load = best = boxes = 0
    for x in range(n):
        slope += change[x]
        load += slope
        if load > best:
            best, boxes = load, 0
        if load == best:
            boxes += 1
    return best, boxes


def main():
    s = sys.stdin.readline().strip()
    print(*busiest_box(s))


main()
