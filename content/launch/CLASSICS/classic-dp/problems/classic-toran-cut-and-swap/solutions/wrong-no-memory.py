import sys


def can(a, b):
    if a == b:
        return True
    for k in range(1, len(a)):
        if can(a[:k], b[:k]) and can(a[k:], b[k:]):
            return True
        if can(a[:k], b[-k:]) and can(a[k:], b[:-k]):
            return True
    return False


def main():
    s, t = sys.stdin.read().split()
    print("YES" if can(s, t) else "NO")


main()
