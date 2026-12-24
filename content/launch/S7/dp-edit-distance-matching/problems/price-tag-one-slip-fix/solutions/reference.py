import sys


def fix_tag(s, t):
    n, m = len(s), len(t)
    i = 0
    while i < n and i < m and s[i] == t[i]:
        i += 1  # viz: agree
    if s == t:
        return "SAME"
    if n == m and s[i + 1:] == t[i + 1:]:
        return "CHANGE"
    if n + 1 == m and s[i:] == t[i + 1:]:
        return "ADD"
    if n == m + 1 and s[i + 1:] == t[i:]:
        return "REMOVE"
    return "NO"


def main():
    s, t = sys.stdin.read().split()
    print(fix_tag(s, t))


main()
