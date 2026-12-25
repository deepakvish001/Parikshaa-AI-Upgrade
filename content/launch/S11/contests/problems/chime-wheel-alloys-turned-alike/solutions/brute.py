import sys


def main():
    n, k = map(int, sys.stdin.read().split())
    seen = set()

    def build(row):
        if len(row) == n:
            if row[0] != row[-1] and len(set(row)) == k:
                seen.add(min(row[s:] + row[:s] for s in range(n)))
            return
        for c in range(k):
            if not row or row[-1] != c:
                build(row + (c,))

    if k <= n:
        build(())
    print(len(seen) % 1000000007)


main()
