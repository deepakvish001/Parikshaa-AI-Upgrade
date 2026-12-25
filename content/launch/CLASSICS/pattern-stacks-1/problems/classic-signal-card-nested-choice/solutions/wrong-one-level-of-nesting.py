import sys


def main():
    s = sys.stdin.read().strip()
    i = 0
    while i + 1 < len(s) and s[i + 1] == "?":
        if s[i] == "T":
            i += 2
        else:
            i += 8 if s[i + 3 : i + 4] == "?" else 4
    print(s[i] if i < len(s) else s[-1])


main()
