import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, q = d[0], d[1]
    a = d[2:2 + n]
    for j in range(2 + n, 2 + n + 3 * q, 3):
        t, x, y = d[j:j + 3]
        if t == 1:
            a[x - 1] = y
            continue
        best = None
        for s in range(x - 1, y):
            for e in range(s + 1, y + 1):
                part = a[s:e]
                whole = sum(part)
                options = [whole]
                if len(part) > 1:
                    options += [whole - day for day in part]
                top = max(options)
                if best is None or top > best:
                    best = top
        print(best)


main()
