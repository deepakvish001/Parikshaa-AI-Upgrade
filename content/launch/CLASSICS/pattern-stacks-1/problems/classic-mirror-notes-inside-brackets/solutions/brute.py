import sys


def main():
    s = sys.stdin.read().strip()
    while ")" in s:
        close = s.index(")")
        start = s.rindex("(", 0, close)
        s = s[:start] + s[start + 1:close][::-1] + s[close + 1:]
    print(s)


main()
