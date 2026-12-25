import sys


def main():
    k, n = map(int, sys.stdin.read().split())
    rows = [((), n)]
    for _ in range(k):
        rows = [(row + (s,), left // s) for row, left in rows for s in range(1, left + 1)]
    wheels = set()
    for row, _ in rows:
        wheels.add(min(row[i:] + row[:i] for i in range(k)))
    print(len(wheels) % (10**9 + 7))


main()
