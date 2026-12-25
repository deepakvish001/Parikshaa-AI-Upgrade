import sys


def main():
    p, t = sys.stdin.read().split()
    found = []
    for i in range(len(t) - len(p) + 1):
        there = {}
        ok = True
        for j, a in enumerate(p):
            b = t[i + j]
            if a.isdigit() or b.isdigit():
                ok = a == b
            else:
                ok = there.setdefault(a, b) == b
            if not ok:
                break
        if ok:
            found.append(i + 1)
    print(len(found), found[0] if found else -1)


main()
