import sys


def main():
    s = sys.stdin.read().split()[0]
    n = len(s)
    good = []
    for p in range(1, n):
        changes = 0
        for start in range(p):
            group = s[start::p]
            changes += len(group) - max(group.count(c) for c in set(group))
            if changes > 1:
                break
        if changes <= 1:
            good.append(p)
    print(good[0], len(good))


main()
