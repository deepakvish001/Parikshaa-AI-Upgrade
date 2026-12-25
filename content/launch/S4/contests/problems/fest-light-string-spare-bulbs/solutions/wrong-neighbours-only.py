import sys


def main():
    s = sys.stdin.read().strip()
    n = len(s)
    print("".join(c for i, c in enumerate(s) if not (0 < i < n - 1 and s[i - 1] == c == s[i + 1])))


main()
