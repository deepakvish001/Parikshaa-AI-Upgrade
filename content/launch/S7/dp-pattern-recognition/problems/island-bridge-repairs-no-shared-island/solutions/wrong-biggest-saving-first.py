import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    edges = [data[1 + 3 * i:4 + 3 * i] for i in range(n - 1)]
    used, total = set(), 0
    for u, v, s in sorted(edges, key=lambda e: -e[2]):
        if u not in used and v not in used:
            used |= {u, v}
            total += s
    print(total)


main()
