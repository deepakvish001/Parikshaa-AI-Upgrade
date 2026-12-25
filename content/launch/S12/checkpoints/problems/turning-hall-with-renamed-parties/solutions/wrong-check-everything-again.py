import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, c = data[:3]
    s = data[3:3 + n]
    at = 3 + n
    for _ in range(q):
        l, r, v = data[at] - 1, data[at + 1] - 1, data[at + 2]
        at += 3
        i = l
        while True:
            s[i] = (s[i] + v) % c
            if i == r:
                break
            i = (i + 1) % n
        for d in range(1, n + 1):
            t = (s[d % n] - s[0]) % c
            ok = True
            for i in range(n):
                if (s[(i + d) % n] - s[i]) % c != t:
                    ok = False
                    break
            if ok:
                print(d, t)
                break


main()
