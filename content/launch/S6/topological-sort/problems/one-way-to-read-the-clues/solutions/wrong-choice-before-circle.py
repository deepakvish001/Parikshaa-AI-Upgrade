import sys


def reading_order(n, rules):
    # Return (0, 0, []) if impossible, (1, 0, order) if unique, (2, step, []) otherwise.
    after = [[] for _ in range(n + 1)]
    waiting = [0] * (n + 1)
    for u, v in rules:
        after[u].append(v)
        waiting[v] += 1
    ready = [x for x in range(1, n + 1) if waiting[x] == 0]
    order = []
    choice = 0
    while ready:
        if len(ready) > 1 and choice == 0:
            choice = len(order) + 1
        note = ready.pop()
        order.append(note)  # viz: read
        for v in after[note]:
            waiting[v] -= 1
            if waiting[v] == 0:
                ready.append(v)
    if len(order) < n and not choice:
        return 0, 0, []
    return (2, choice, []) if choice else (1, 0, order)


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    rules = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]
    kind, step, order = reading_order(n, rules)
    if kind == 0:
        print("IMPOSSIBLE")
    elif kind == 1:
        print("UNIQUE")
        print(*order)
    else:
        print("MANY", step)


main()
