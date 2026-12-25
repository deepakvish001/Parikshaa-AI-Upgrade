import sys


def casting_chances(n, m, pairs):
    # pairs holds (x, y), numbered from 1. Return (actor letters, role letters).
    sys.setrecursionlimit(10000)
    likes = [[] for _ in range(n + 1)]
    fans = [[] for _ in range(m + 1)]
    for x, y in pairs:
        likes[x].append(y)
        fans[y].append(x)
    role_of = [0] * (n + 1)
    actor_of = [0] * (m + 1)

    def place(x, seen):
        for y in likes[x]:
            if not seen[y]:
                seen[y] = True
                if not actor_of[y] or place(actor_of[y], seen):
                    actor_of[y] = x
                    role_of[x] = y
                    return True
        return False

    for x in range(1, n + 1):
        place(x, [False] * (m + 1))  # viz: try

    def letters(adj, own, other):
        out = [False] * len(own)
        stack = [v for v in range(1, len(own)) if not own[v]]
        for v in stack:
            out[v] = True
        while stack:
            v = stack.pop()
            for w in adj[v]:
                back = other[w]
                if back and not out[back]:
                    out[back] = True
                    stack.append(back)
        return "".join("N" if not adj[v] else "S" if out[v] else "A" for v in range(1, len(own)))

    actors = letters(likes, role_of, actor_of)  # viz: side
    free = [x for x in range(1, n + 1) if not role_of[x]]
    hit = set()
    done = set(free)
    while free:
        for y in likes[free.pop()]:
            hit.add(y)
            if actor_of[y] and actor_of[y] not in done:
                done.add(actor_of[y])
                free.append(actor_of[y])
    roles = "".join("N" if not fans[y] else "S" if y in hit else "A" for y in range(1, m + 1))
    return actors, roles


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m = d[0], d[1]
    for line in casting_chances(n, m, list(zip(d[3::2], d[4::2]))):
        print(line)


main()
