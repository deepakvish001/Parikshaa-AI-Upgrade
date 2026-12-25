import sys


def main():
    s = sys.stdin.readline().strip()
    n = len(s)
    best = n
    seen = {(0, n)}
    todo = [(0, n)]
    while todo:
        lo, hi = todo.pop()
        best = min(best, hi - lo)
        c = s[lo] if hi > lo else ""
        a = 1
        while a < hi - lo and s[lo + a - 1] == c:
            b = 1
            while a + b <= hi - lo and s[hi - b] == c:
                state = (lo + a, hi - b)
                if state not in seen:
                    seen.add(state)
                    todo.append(state)
                b += 1
            a += 1
    print(best)


main()
