import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    left = [0] + data[1::2]
    right = [0] + data[2::2]
    nxt = [0] * (n + 1)
    row = [1]
    while row:
        below = []
        for p in row:
            l, r = left[p], right[p]
            if l and r:
                nxt[l] = r
            last = r or l
            q = nxt[p]
            if last and q:
                nxt[last] = left[q] or right[q]
            below += [c for c in (l, r) if c]
        row = below
    print(*nxt[1:])


main()
