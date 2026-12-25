import sys


def main():
    s = sys.stdin.read().strip()
    i = 0
    while i + 1 < len(s) and s[i + 1] == "?":
        depth, j = 0, i + 2
        while s[j] != ":" or depth:
            if s[j] == "?":
                depth += 1
            elif s[j] == ":":
                depth -= 1
            j += 1
        i = i + 2 if s[i] == "T" else j + 1
    print(s[i])


main()
