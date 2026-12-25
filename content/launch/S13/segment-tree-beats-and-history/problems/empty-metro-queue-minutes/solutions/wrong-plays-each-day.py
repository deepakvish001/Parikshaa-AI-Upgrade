import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m, k = data[:3]
    people = data[3:3 + n]
    at = 3 + n
    minutes = [data[at + 3 * j:at + 3 * j + 3] for j in range(m)]
    at += 3 * m
    for _ in range(k):
        p, s, e = data[at:at + 3]
        at += 3
        queue = people[p - 1]
        empty = 0
        for j in range(e):
            l, r, v = minutes[j]
            if l <= p <= r:
                queue = max(0, queue + v)
            if queue == 0 and j >= s - 1:
                empty += 1
        print(empty)


main()
