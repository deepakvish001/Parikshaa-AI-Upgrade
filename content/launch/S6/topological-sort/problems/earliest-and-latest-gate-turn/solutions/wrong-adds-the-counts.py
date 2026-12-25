import sys


def turn_range(n, rules):
    # rules is a list of (u, v). Return a list of (earliest, latest) for gates 1..n.
    after = [[] for _ in range(n + 1)]
    waiting = [0] * (n + 1)
    for u, v in rules:
        after[u].append(v)
        waiting[v] += 1
    order = [g for g in range(1, n + 1) if waiting[g] == 0]
    above = [0] * (n + 1)
    for g in order:
        for v in after[g]:
            above[v] += above[g] + 1
            waiting[v] -= 1
            if waiting[v] == 0:
                order.append(v)
    below = [0] * (n + 1)
    early = [0] * (n + 1)
    late = [0] * (n + 1)
    for g in reversed(order):
        for v in after[g]:
            below[g] += below[v] + 1
        below[g] = min(below[g], n - 1)
        early[g] = min(above[g], n - 1) + 1
        late[g] = n - below[g]  # viz: range
    return [(early[g], late[g]) for g in range(1, n + 1)]


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    rules = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]
    for early, late in turn_range(n, rules):
        print(early, late)


main()
