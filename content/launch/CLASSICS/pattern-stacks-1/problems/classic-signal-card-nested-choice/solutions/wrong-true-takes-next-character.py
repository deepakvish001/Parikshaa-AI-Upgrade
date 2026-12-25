import sys


def main():
    s = sys.stdin.read().strip()
    i = 0
    while i + 1 < len(s) and s[i + 1] == "?":
        if s[i] == "T":
            i += 2
            break
        depth, j = 0, i + 2
        while s[j] != ":" or depth:
            depth += 1 if s[j] == "?" else -1 if s[j] == ":" else 0
            j += 1
        i = j + 1
    print(s[i])


main()
