import sys


def fewest_walks(n, hall, rules):
    adj = [[] for _ in range(n)]
    waits = [0] * n
    for a, b in rules:
        adj[a - 1].append(b - 1)
        waits[b - 1] += 1
    best = -1
    for first in (1, 2):
        left = waits[:]
        ready = [[], [], []]
        for i in range(n):
            if left[i] == 0:
                ready[hall[i]].append(i)
        at, walks, done = first, 0, 0
        while ready[1] or ready[2]:
            if not ready[at]:
                at, walks = 3 - at, walks + 1
            u = ready[at].pop()
            done += 1  # viz: job
            for v in adj[u]:
                left[v] -= 1
                if left[v] == 0:
                    ready[hall[v]].append(v)
        if done == n and (best < 0 or walks < best):
            best = walks
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    hall = data[2:2 + n]
    rules = [(data[2 + n + 2 * i], data[3 + n + 2 * i]) for i in range(m)]
    print(fewest_walks(n, hall, rules))


main()
