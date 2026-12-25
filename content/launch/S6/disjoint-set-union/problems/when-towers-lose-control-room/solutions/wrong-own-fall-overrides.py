import sys


def root(parent, x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x


def lost_after(n, cables, falls):
    # cables is a list of (a, b), falls the fallen towers in order. Return n numbers.
    near = [[] for _ in range(n + 1)]
    for a, b in cables:
        near[a].append(b)
        near[b].append(a)
    parent = list(range(n + 1))
    members = [[t] for t in range(n + 1)]
    standing = [False] * (n + 1)
    answer = [0] * (n + 1)

    def stand(tower, when):
        standing[tower] = True
        for other in near[tower]:
            if not standing[other]:
                continue
            a, b = root(parent, tower), root(parent, other)
            if a == b:
                continue
            control = root(parent, 1)
            if a == control or b == control:
                for t in members[b if a == control else a]:
                    answer[t] = when
            if len(members[a]) < len(members[b]):
                a, b = b, a
            parent[b] = a
            members[a] += members[b]
            members[b] = []

    gone = set(falls)
    answer[1] = -1
    for tower in range(1, n + 1):
        if tower not in gone:
            stand(tower, -1)
    for k in range(len(falls), 0, -1):
        tower = falls[k - 1]
        stand(tower, k)  # viz: undo
    # a fallen tower is given the number of its own fall
    for k, tower in enumerate(falls, 1):
        answer[tower] = k
    return answer[1:]


def main():
    data = iter(sys.stdin.read().split())
    n, m, d = int(next(data)), int(next(data)), int(next(data))
    cables = [(int(next(data)), int(next(data))) for _ in range(m)]
    falls = [int(next(data)) for _ in range(d)]
    print(*lost_after(n, cables, falls))


main()
