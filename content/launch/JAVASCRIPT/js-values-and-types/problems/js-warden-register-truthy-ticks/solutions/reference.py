import sys


def main():
    lines = sys.stdin.read().split("\n")
    falsy = {"false", "0", '""', "null", "undefined"}
    at = 1
    for _ in range(int(lines[0])):
        k = int(lines[at])
        row = [s.strip() for s in lines[at + 1 : at + 1 + k]]
        at += k + 1
        bad = [i + 1 for i, s in enumerate(row) if s in falsy]
        print(k - len(bad), bad[0] if bad else 0)


main()
