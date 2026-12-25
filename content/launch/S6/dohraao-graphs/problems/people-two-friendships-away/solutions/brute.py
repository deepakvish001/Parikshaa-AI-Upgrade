import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, s = data[:3]
    pairs = set()
    for i in range(m):
        u, v = data[3 + 2 * i], data[4 + 2 * i]
        pairs.add((u, v))
        pairs.add((v, u))
    friends = [y for y in range(1, n + 1) if (s, y) in pairs]
    total = 0
    for x in range(1, n + 1):
        if x != s and (s, x) not in pairs and any((x, y) in pairs for y in friends):
            total += 1
    print(total)


main()
