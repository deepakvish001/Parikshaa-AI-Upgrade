import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, q = d[0], d[1]
    v = d[2:2 + n]
    at = 2 + n
    for _ in range(q):
        t, i, x = d[at:at + 3]
        at += 3
        if t == 1:
            v[i - 1] = x
            continue
        total, big, ans = 0, 0, -1
        for r in range(i - 1, n):
            total += v[r]
            big = max(big, v[r])
            if total - big >= x:
                ans = r + 1
                break
        print(ans)


main()
