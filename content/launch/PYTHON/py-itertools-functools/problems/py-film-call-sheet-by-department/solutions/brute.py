import sys


def main():
    words = sys.stdin.read().split()
    n = int(words[0])
    pairs = [(words[1 + 2 * i], words[2 + 2 * i]) for i in range(n)]
    for dept in sorted({d for d, _ in pairs}):
        names = sorted(name for d, name in pairs if d == dept)
        print(dept, len(names), *names)


main()
