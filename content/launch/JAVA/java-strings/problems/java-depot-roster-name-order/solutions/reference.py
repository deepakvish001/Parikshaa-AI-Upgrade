import sys


def diff(a, b):
    for x, y in zip(a, b):
        if x != y:
            return ord(x) - ord(y)
    return len(a) - len(b)


def main():
    lines = sys.stdin.read().split("\n")
    n = int(lines[0])
    seen = set()
    for i in range(1, n + 1):
        seen.add(lines[i].strip("_"))
    names = sorted(seen, key=lambda s: (s.lower(), s))
    print(len(names))
    print(" | ".join(names))
    print(diff(names[0], names[-1]))


main()
