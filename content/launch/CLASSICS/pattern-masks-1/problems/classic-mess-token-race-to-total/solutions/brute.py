import sys


def wins(left, need):
    for x in left:
        if x >= need:
            return True
        if not wins(left - {x}, need - x):
            return True
    return False


def main():
    m, target = map(int, sys.stdin.read().split())
    possible = sum(range(1, m + 1)) >= target
    print("YES" if possible and wins(frozenset(range(1, m + 1)), target) else "NO")


main()
