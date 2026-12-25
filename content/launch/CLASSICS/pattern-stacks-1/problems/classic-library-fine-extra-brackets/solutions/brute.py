import sys


def main():
    s = sys.stdin.read().strip()
    while ")" in s:
        close = s.index(")")
        start = s.rindex("(", 0, close)
        inside = s[start + 1:close]
        if not any(c in "+-*/" for c in inside):
            print("yes")
            return
        s = s[:start] + "x" + s[close + 1:]
    print("no")


main()
