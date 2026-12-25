import sys


def main():
    d = sys.stdin.read().split()
    n, q = int(d[0]), int(d[1])
    w = d[2:2 + n]
    p = 2 + n
    c = [d[p + 2 * i] + ":" + d[p + 2 * i + 1] for i in range(n)]
    p += 2 * n
    for _ in range(q):
        row = w if d[p] == "W" else c
        left, right, k = int(d[p + 1]), int(d[p + 2]), int(d[p + 3])
        p += 4
        part = row[left - 1:right]
        k %= len(part)
        row[left - 1:right] = part[k:] + part[:k]
        print(row[left - 1])
    print(*w)
    print(*c)


main()
