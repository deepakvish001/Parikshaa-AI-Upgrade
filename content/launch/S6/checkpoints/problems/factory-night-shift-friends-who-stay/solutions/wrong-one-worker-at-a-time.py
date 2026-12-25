import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    friends = [[] for _ in range(n + 1)]
    for i in range(m):
        a, b = data[3 + 2 * i], data[4 + 2 * i]
        friends[a].append(b)
        friends[b].append(a)
    count = [len(f) for f in friends]
    gone = [False] * (n + 1)
    evenings = 0
    changed = True
    while changed:
        changed = False
        for v in range(1, n + 1):
            if not gone[v] and count[v] < k:
                gone[v] = changed = True
                for f in friends[v]:
                    count[f] -= 1
        evenings += changed
    print(evenings, n - sum(gone))


main()
