import sys
from collections import Counter


def main():
    data = sys.stdin.read().split()
    target, sheets = data[0], [Counter(s) for s in data[2:]]
    missing = Counter(target)
    used = 0
    while missing:
        got = max((missing & s for s in sheets), key=lambda g: sum(g.values()))
        if not got:
            print(-1)
            return
        missing -= got
        used += 1
    print(used)


main()
