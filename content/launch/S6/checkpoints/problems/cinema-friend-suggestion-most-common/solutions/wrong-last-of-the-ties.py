import sys


def suggest_friend(n, pairs, s):
    # pairs is a list of (a, b) friendships. Return (member, common_friends).
    friends = [[] for _ in range(n + 1)]
    for a, b in pairs:
        friends[a].append(b)
        friends[b].append(a)
    common = [0] * (n + 1)
    for f in friends[s]:
        for x in friends[f]:
            common[x] += 1  # viz: meet
    common[s] = 0
    for f in friends[s]:
        common[f] = 0
    best = 0
    for v in range(1, n + 1):
        if common[v] and common[v] >= common[best]:
            best = v
    return best, common[best]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, s = data[:3]
    pairs = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(m)]
    print(*suggest_friend(n, pairs, s))


main()
