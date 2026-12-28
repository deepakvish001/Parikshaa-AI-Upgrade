import sys
from bisect import bisect_left
from heapq import nsmallest


def mark_cans(old, marks, new):
    lines = [sorted(row[j] for row in old) for j in range(3)]

    def place(row):
        return [bisect_left(lines[j], row[j]) for j in range(3)]

    seats = [place(row) for row in old]
    voters = min(25, 5 + len(old) // 100 * 2)
    out = []
    for row in new:
        a, b, c = place(row)
        near = nsmallest(voters, [((a - s[0]) ** 2 + (b - s[1]) ** 2 + (c - s[2]) ** 2, k) for s, k in zip(seats, marks)])
        out.append(1 if 2 * sum(k for _, k in near) > len(near) else 0)
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 2
    for _ in range(data[0]):
        n, m = data[at + 2], data[at + 3]
        at += 4
        old = [data[at + 4 * i:at + 4 * i + 3] for i in range(n)]
        marks = [data[at + 4 * i + 3] for i in range(n)]
        at += 4 * n
        new = [data[at + 3 * i:at + 3 * i + 3] for i in range(m)]
        at += 3 * m
        print(*mark_cans(old, marks, new))


main()
