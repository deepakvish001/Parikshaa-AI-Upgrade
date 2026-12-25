import sys


def ready_times(n, events, need, teams):
    # events[i] = (kind, a, b). Return the first event number for each team, or -1.
    m, k = len(events), len(teams)
    low = [1] * k
    high = [m + 1] * k
    while True:
        wanted = [[] for _ in range(m + 1)]
        open_left = False
        for j in range(k):
            if low[j] < high[j]:
                wanted[(low[j] + high[j]) // 2].append(j)
                open_left = True
        if not open_left:
            break
        parent = list(range(n + 1))
        add = [0] * (n + 1)
        count = [1] * (n + 1)
        for t, (kind, a, b) in enumerate(events, 1):
            while parent[a] != a:
                a = parent[a]
            if kind == 2:
                add[a] += b
            else:
                while parent[b] != b:
                    b = parent[b]
                if a != b:
                    if count[a] < count[b]:
                        a, b = b, a
                    parent[b] = a
                    add[b] -= add[a]
                    count[a] += count[b]
            for j in wanted[t]:
                total = 0
                for s in teams[j]:
                    while parent[s] != s:
                        total += add[s]
                        if parent[parent[s]] != parent[s]:
                            parent[s] = parent[parent[s]]
                        s = parent[s]
                    total += add[s]
                    if total >= need[j]:
                        break
                if total >= need[j]:  # viz: check
                    high[j] = t
                else:
                    low[j] = t + 1
    return [t if t <= m else -1 for t in low]


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, m, k = next(data), next(data), next(data)
    events = [(next(data), next(data), next(data)) for _ in range(m)]
    need, teams = [], []
    for _ in range(k):
        need.append(next(data))
        c = next(data)
        teams.append([next(data) for _ in range(c)])
    print(*ready_times(n, events, need, teams))


main()
