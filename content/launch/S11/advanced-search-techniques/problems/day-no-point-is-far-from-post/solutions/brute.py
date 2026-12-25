import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    m, q = d[0], d[1]
    p = d[2:2 + m]
    for j in range(q):
        l, r, g = d[2 + m + 3 * j:5 + m + 3 * j]
        inside, ans = [], -1
        for day in range(m):
            if l <= p[day] <= r:
                insort(inside, p[day])
            if inside and inside[0] - l <= g and r - inside[-1] <= g:
                if all(b - a <= 2 * g for a, b in zip(inside, inside[1:])):
                    ans = day + 1
                    break
        print(ans)


from bisect import insort

main()
