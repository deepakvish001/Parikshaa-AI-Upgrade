import sys


def main():
    s = sys.stdin.read().split()[0]
    shapes = set()
    for i in range(len(s)):
        for j in range(i + 1, len(s) + 1):
            name = {}
            shapes.add(tuple(name.setdefault(c, len(name)) for c in s[i:j]))
    print(len(shapes))


main()
