import sys


def main():
    s = sys.stdin.read().strip()
    a, b, peeled = 0, len(s) - 1, 0
    while a < b:
        if s[a] == s[b]:
            a += 1
            b -= 1
        else:
            a += 1
            peeled += 1
    print(peeled)


main()
