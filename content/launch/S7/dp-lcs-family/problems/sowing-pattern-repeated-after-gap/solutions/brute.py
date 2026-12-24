import sys


def main():
    s, g = sys.stdin.read().split()
    g = int(g)
    best = 0
    for mask in range(1 << len(s)):
        chosen = [i for i in range(len(s)) if mask >> i & 1]
        last = -1
        ok = True
        for p in chosen:
            q = max(last + 1, p + g)
            while q < len(s) and s[q] != s[p]:
                q += 1
            if q >= len(s):
                ok = False
                break
            last = q
        if ok:
            best = max(best, len(chosen))
    print(best)


main()
