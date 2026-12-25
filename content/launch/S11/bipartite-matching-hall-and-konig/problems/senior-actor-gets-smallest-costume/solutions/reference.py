import sys


def cast_by_seniority(n, m, pairs):
    # pairs holds (x, c), numbered from 1. Return a list of n costume numbers.
    sys.setrecursionlimit(10000)
    fits = [[] for _ in range(n + 1)]
    fans = [[] for _ in range(m + 1)]
    for x, c in pairs:
        fits[x].append(c)
        fans[c].append(x)
    for row in fits:
        row.sort()
    mine = [0] * (n + 1)
    owner = [0] * (m + 1)
    locked = [False] * (m + 1)

    def place(x, seen):
        for c in fits[x]:
            if not locked[c] and not seen[c]:
                seen[c] = True
                if not owner[c] or place(owner[c], seen):
                    owner[c] = x
                    mine[x] = c
                    return True
        return False

    for x in range(1, n + 1):
        place(x, [False] * (m + 1))
    for i in range(1, n + 1):
        old = mine[i]
        movable = [False] * (n + 1)
        idle = False
        if old:
            todo = [c for c in range(1, m + 1) if not owner[c]] + [old]
            for d in todo:
                for j in fans[d]:
                    if j > i and not movable[j] and mine[j] != d:
                        movable[j] = True
                        if mine[j]:
                            todo.append(mine[j])
                        else:
                            idle = True
        for c in fits[i]:
            if locked[c]:
                continue
            if old and c >= old:
                break
            j = owner[c]
            if not old or not j or idle or movable[j]:
                if old:
                    owner[old] = 0
                if j:
                    mine[j] = 0
                owner[c] = i
                mine[i] = c
                locked[c] = True
                if old and j:
                    seen = [False] * (m + 1)
                    for f in range(i + 1, n + 1):
                        if not mine[f] and place(f, seen):
                            break
                break
        if mine[i]:
            locked[mine[i]] = True
        now = mine[i]  # viz: fix
    return mine[1:]


def main():
    d = list(map(int, sys.stdin.read().split()))
    answer = cast_by_seniority(d[0], d[1], list(zip(d[3::2], d[4::2])))
    print(sum(1 for c in answer if c))
    print(*answer)


main()
