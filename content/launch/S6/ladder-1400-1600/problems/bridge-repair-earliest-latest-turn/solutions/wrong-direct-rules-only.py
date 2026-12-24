import sys


def turn_range(n, rules, x):
    # rules is a list of pairs (u, v): u before v. Return (earliest, latest) or (-1, -1).
    after = [[] for _ in range(n + 1)]
    before = [[] for _ in range(n + 1)]
    waiting = [0] * (n + 1)
    for u, v in rules:
        after[u].append(v)
        before[v].append(u)
        waiting[v] += 1
    order = [i for i in range(1, n + 1) if waiting[i] == 0]
    for a in order:
        for b in after[a]:
            waiting[b] -= 1
            if waiting[b] == 0:
                order.append(b)  # viz: free
    if len(order) < n:
        return -1, -1
    sizes = []
    for near in (before, after):
        seen = [False] * (n + 1)
        seen[x] = True
        todo = [x]
        for a in todo[:1]:
            for b in near[a]:
                if not seen[b]:
                    seen[b] = True
                    todo.append(b)  # viz: reach
        sizes.append(len(todo) - 1)
    return sizes[0] + 1, n - sizes[1]


def main():
    data = sys.stdin.read().split()
    n, m, x = int(data[0]), int(data[1]), int(data[2])
    rules = [(int(data[3 + 2 * i]), int(data[4 + 2 * i])) for i in range(m)]
    print(*turn_range(n, rules, x))


main()
