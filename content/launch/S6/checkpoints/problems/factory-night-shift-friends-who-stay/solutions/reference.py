import sys


def night_shift(n, k, pairs):
    # pairs is a list of (a, b). Return (evenings, remaining).
    friends = [[] for _ in range(n + 1)]
    for a, b in pairs:
        friends[a].append(b)
        friends[b].append(a)
    count = [len(f) for f in friends]
    leaving = [v for v in range(1, n + 1) if count[v] < k]
    evenings, left = 0, 0
    while leaving:
        evenings += 1
        left += len(leaving)
        later = []
        for v in leaving:
            for f in friends[v]:
                count[f] -= 1  # viz: lose
                if count[f] == k - 1:
                    later.append(f)
        leaving = later
    return evenings, n - left


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    pairs = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(m)]
    print(*night_shift(n, k, pairs))


main()
