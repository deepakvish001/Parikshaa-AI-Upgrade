import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[:2]
    a = data[2:2 + n]
    last, out = 0, []
    for j in range(q):
        l = (data[2 + n + 2 * j] + last) % n
        r = (data[3 + n + 2 * j] + last) % n
        l, r = min(l, r), max(l, r)
        have = set(a[l:r + 1])
        last = len([v for v in have if v + 1 not in have])
        out.append(last)
    print(*out)


main()
