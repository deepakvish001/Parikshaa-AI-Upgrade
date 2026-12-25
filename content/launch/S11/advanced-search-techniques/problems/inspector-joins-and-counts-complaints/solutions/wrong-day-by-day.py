import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m, q = d[0], d[1], d[2]
    ev = [d[3 + 3 * i:6 + 3 * i] for i in range(m)]
    at = 3 + 3 * m
    for _ in range(q):
        l, r, s, need = d[at:at + 4]
        at += 4
        total, ans = 0, -1
        for day in range(s - 1, m):
            x, y, w = ev[day]
            total += w * max(0, min(r, y) - max(l, x) + 1)
            if total >= need:
                ans = day + 1
                break
        print(ans)


main()
