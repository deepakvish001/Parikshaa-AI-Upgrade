import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    sys.setrecursionlimit(30000)
    pairs = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]
    before = [[] for _ in range(n + 1)]
    for x, y in pairs:
        before[max(x, y)].append(min(x, y))
    at = 2 + 2 * m
    own = [[]]
    for _ in range(n):
        own.append(data[at + 1:at + 1 + data[at]])
        at += 1 + data[at]
    wear = [0] * (n + 1)

    def dress(i):
        if i > n:
            return True
        for c in own[i]:
            if all(wear[w] != c for w in before[i]):
                wear[i] = c
                if dress(i + 1):
                    return True
        return False

    if dress(1):
        print(*wear[1:])
    else:
        print(-1)


main()
