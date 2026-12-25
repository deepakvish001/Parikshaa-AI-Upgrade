import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m, q = d[0], d[1], d[2]
    h = d[3:3 + n]
    at = 3 + n
    links = [(d[at + 2 * i] - 1, d[at + 2 * i + 1] - 1) for i in range(m)]
    at += 2 * m
    for _ in range(q):
        u, lo, hi, k = d[at:at + 4]
        at += 4
        label = list(range(n))
        ans = -1
        for day in range(m + 1):
            if day:
                a, b = links[day - 1]
                old, new = label[a], label[b]
                if old != new:
                    label = [new if x == old else x for x in label]
            mine = label[u - 1]
            if sum(1 for i in range(n) if label[i] == mine and lo <= h[i] <= hi) >= k:
                ans = day
                break
        print(ans)


main()
