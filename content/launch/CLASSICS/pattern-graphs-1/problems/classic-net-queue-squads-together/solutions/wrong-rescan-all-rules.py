import sys


def order_players(n, m, squad, rules):
    group = [0] * (n + 1)
    groups = m
    for i in range(1, n + 1):
        group[i] = squad[i - 1]
        if squad[i - 1] == 0:
            groups += 1
            group[i] = groups
    inside = [[] for _ in range(n + 1)]
    inside_wait = [0] * (n + 1)
    across = [[] for _ in range(groups + 1)]
    across_wait = [0] * (groups + 1)
    for a, b in rules:
        if group[a] == group[b]:
            inside[a].append(b)
            inside_wait[b] += 1
        else:
            across[group[a]].append(group[b])
            across_wait[group[b]] += 1

    def sort(top, after, wait):
        queue = [v for v in range(1, top + 1) if wait[v] == 0]
        for v in queue:
            for w in after[v]:
                wait[w] -= 1
                if wait[w] == 0:
                    queue.append(w)
        return queue

    players = sort(n, inside, inside_wait)
    blocks = []
    done = [False] * (groups + 1)
    while len(blocks) < groups:
        blocked = [False] * (groups + 1)
        for a, b in rules:
            if group[a] != group[b] and not done[group[a]]:
                blocked[group[b]] = True
        free = next((g for g in range(1, groups + 1) if not done[g] and not blocked[g]), 0)
        if free == 0:
            break
        done[free] = True
        blocks.append(free)
    if len(players) < n or len(blocks) < groups:
        return []
    members = [[] for _ in range(groups + 1)]
    for p in players:
        members[group[p]].append(p)
    answer = []
    for block in blocks:
        for player in members[block]:
            answer.append(player)  # viz: add
    return answer


def main():
    data = sys.stdin.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    squad = [int(x) for x in data[3:3 + n]]
    rest = [int(x) for x in data[3 + n:]]
    rules = [(rest[2 * i], rest[2 * i + 1]) for i in range(k)]
    order = order_players(n, m, squad, rules)
    if order:
        print(*order)
    else:
        print(-1)


main()
