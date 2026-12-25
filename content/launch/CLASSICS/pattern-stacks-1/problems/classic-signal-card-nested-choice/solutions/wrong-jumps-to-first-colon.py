import sys


def main():
    s = sys.stdin.read().strip()
    i = 0
    while i + 1 < len(s) and s[i + 1] == "?":
        i = i + 2 if s[i] == "T" else s.index(":", i + 2) + 1
    print(s[i])


main()
