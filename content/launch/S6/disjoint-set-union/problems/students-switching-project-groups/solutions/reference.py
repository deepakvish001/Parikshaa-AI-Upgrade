import sys


def root(parent, x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x


def group_ledger(n, events):
    # events holds (t, x, y); y is 0 for types 3 and 4. Return (size, groups) per type 4.
    parent = list(range(n + 1))
    members = [1] * (n + 1)
    node = list(range(n + 1))
    groups = n
    answers = []

    def fresh(count):
        parent.append(len(parent))
        members.append(count)
        return len(parent) - 1

    for t, x, y in events:
        a = root(parent, node[x])
        if t == 1:
            b = root(parent, node[y])
            if a != b:
                if members[a] < members[b]:
                    a, b = b, a
                parent[b] = a
                members[a] += members[b]
                groups -= 1
        elif t == 2:
            b = root(parent, node[y])
            if a != b:
                members[a] -= 1
                if members[a] == 0:
                    groups -= 1
                node[x] = fresh(0)
                parent[node[x]] = b
                members[b] += 1
        elif t == 3:
            if members[a] > 1:
                members[a] -= 1
                node[x] = fresh(1)
                groups += 1
        else:
            answers.append((members[a], groups))
        a = root(parent, node[x])  # viz: event
    return answers


def main():
    data = iter(sys.stdin.read().split())
    n, q = int(next(data)), int(next(data))
    events = []
    for _ in range(q):
        t, x = int(next(data)), int(next(data))
        events.append((t, x, int(next(data)) if t <= 2 else 0))
    for size, groups in group_ledger(n, events):
        print(size, groups)


main()
