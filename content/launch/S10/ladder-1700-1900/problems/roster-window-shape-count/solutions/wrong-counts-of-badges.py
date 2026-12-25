import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    p = data[2:]
    seen = {}
    for l in range(n - m + 1):
        names = {}
        for v in p[l:l + m]:
            names[v] = names.get(v, 0) + 1
        shape = tuple(sorted(names.values()))
        seen[shape] = seen.get(shape, 0) + 1
    print(len(seen), max(seen.values()))


main()
