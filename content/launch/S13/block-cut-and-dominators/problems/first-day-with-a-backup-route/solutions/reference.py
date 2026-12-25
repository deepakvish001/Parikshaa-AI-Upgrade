import sys


def first_backup_days(n, tracks, asks):
    # tracks and asks are lists of pairs. Return the list of answers.
    boss = list(range(n + 1))
    near, extra = [[] for _ in range(n + 1)], []
    for day, (u, v) in enumerate(tracks, 1):
        a, b = u, v
        while boss[a] != a:
            boss[a] = boss[boss[a]]
            a = boss[a]
        while boss[b] != b:
            boss[b] = boss[boss[b]]
            b = boss[b]
        if a == b:
            extra.append((day, u, v))
        else:
            boss[a] = b
            near[u].append(v)
            near[v].append(u)
    # hang the forest: parent, depth, one long jump a station
    up, jump, depth, root = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
    for start in range(1, n + 1):
        if root[start]:
            continue
        root[start] = up[start] = jump[start] = start
        order = [start]
        for v in order:
            j = jump[v]
            far = jump[j] if depth[v] - depth[j] == depth[j] - depth[jump[j]] else v
            for x in near[v]:
                if x != up[v]:
                    up[x], jump[x], depth[x], root[x] = v, far, depth[v] + 1, start
                    order.append(x)

    def climb(a, goal):
        while depth[a] > goal:
            a = jump[a] if depth[jump[a]] >= goal else up[a]
        return a

    def meet(a, b):
        a, b = climb(a, depth[b]), climb(b, depth[a])
        while a != b:
            if jump[a] != jump[b]:
                a, b = jump[a], jump[b]
            else:
                a, b = up[a], up[b]
        return a

    # groups of forest tracks; the track from v to its parent is called v
    never = len(tracks) + 1
    lead, size, top = list(range(n + 1)), [1] * (n + 1), up[:]
    first, joined = [never] * (n + 1), [never] * (n + 1)  # first merge; day it went below its lead

    def merge(a, b, day):
        if size[a] < size[b]:
            a, b = b, a
        for x in (a, b):
            if size[x] == 1:
                first[x] = day
        lead[b], joined[b] = a, day
        size[a] += size[b]
        if depth[top[b]] < depth[top[a]]:
            top[a] = top[b]
        return a

    for day, u, v in extra:
        goal, whole = depth[meet(u, v)], 0
        for s in (u, v):
            while depth[s] > goal:
                c = s
                while lead[c] != c:
                    c = lead[c]
                s = top[c]
                if whole != c:
                    whole = merge(whole, c, day) if whole else c  # viz: tie
    answer = []
    for a, b in asks:
        if root[a] != root[b]:
            answer.append(-1)
            continue
        p = meet(a, b)
        x = a if a != p else climb(b, depth[p] + 1)
        y = b if b != p else climb(a, depth[p] + 1)
        day = first[x] if x == y else 0
        while x != y and day < never:
            if joined[x] > joined[y]:
                x, y = y, x
            day = joined[x]
            x = lead[x]
        answer.append(day if day < never else -1)
    return answer


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[:2]
    pairs = list(zip(data[3::2], data[4::2]))
    print(*first_backup_days(n, pairs[:m], pairs[m:]), sep="\n")


main()
