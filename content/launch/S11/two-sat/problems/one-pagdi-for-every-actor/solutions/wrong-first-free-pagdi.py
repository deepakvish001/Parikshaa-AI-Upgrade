import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, r = data[0], data[2]
    bad = {}
    for i in range(r):
        c, d = data[3 + 2 * n + 2 * i:5 + 2 * n + 2 * i]
        bad.setdefault(c, set()).add(d)
        bad.setdefault(d, set()).add(c)
    used = set()
    out = []
    for i in range(n):
        for c in data[3 + 2 * i:5 + 2 * i]:
            if c not in used and not (bad.get(c, set()) & used):
                used.add(c)
                out.append(c)
                break
        else:
            print("NO")
            return
    print(*out)


main()
