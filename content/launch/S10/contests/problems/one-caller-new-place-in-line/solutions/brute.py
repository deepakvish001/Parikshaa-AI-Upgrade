import sys


def main():
    s = sys.stdin.readline().strip()
    best = None
    for i in range(len(s)):
        rest = s[:i] + s[i + 1:]
        for j in range(len(rest) + 1):
            t = rest[:j] + s[i] + rest[j:]
            c = sum(1 for k in range(1, len(t)) if t[k] != t[k - 1])
            if best is None or c < best:
                best = c
    print(best)


main()
