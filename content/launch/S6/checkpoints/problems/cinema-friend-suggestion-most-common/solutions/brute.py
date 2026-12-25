import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, s = data[:3]
    friends = [set() for _ in range(n + 1)]
    for i in range(m):
        a, b = data[3 + 2 * i], data[4 + 2 * i]
        friends[a].add(b)
        friends[b].add(a)
    options = [(0, 0)]
    for v in range(1, n + 1):
        if v != s and v not in friends[s]:
            common = len(friends[v] & friends[s])
            if common:
                options.append((common, -v))
    common, v = max(options)
    print(-v, common)


main()
