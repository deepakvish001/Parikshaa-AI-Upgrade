import sys


def main():
    s = sys.stdin.readline().strip()
    if s == s[::-1]:
        print(0)
        return
    for p in range(len(s)):
        t = s[:p] + s[p + 1:]
        if t == t[::-1]:
            print(p + 1)
            return
    print(-1)


main()
