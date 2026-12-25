import sys


def fits(group, need):
    i = 0
    for x in sorted(group):
        if i < len(need) and x >= need[i]:
            i += 1
    return i == len(need)


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m = d[0], d[1]
    s = d[2:2 + n]
    need = sorted(d[2 + n:])
    best = None
    for l in range(n):
        for r in range(l, n):
            if fits(s[l:r + 1], need):
                if best is None or r - l + 1 < best[0]:
                    best = (r - l + 1, l + 1)
                break
    if best is None:
        print(-1)
    else:
        print(best[0], best[1])


main()
