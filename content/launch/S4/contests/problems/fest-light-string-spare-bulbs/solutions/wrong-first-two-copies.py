import sys


def main():
    s = sys.stdin.read().strip()
    seen = {}
    kept = []
    for c in s:
        seen[c] = seen.get(c, 0) + 1
        if seen[c] <= 2:
            kept.append(c)
    print("".join(kept))


main()
