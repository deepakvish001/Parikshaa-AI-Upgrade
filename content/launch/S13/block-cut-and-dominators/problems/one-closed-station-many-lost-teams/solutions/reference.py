import sys


def risky_stations(n, tracks, crews):
    # tracks: pairs (u, v). crews: pairs (r, stations). Return one count for each crew.
    out, waiting = [[] for _ in range(n + 1)], [0] * (n + 1)
    for u, v in tracks:
        out[u].append(v)
        waiting[v] += 1
    up, jump, depth = [0] * (n + 1), [1] * (n + 1), [0] * (n + 1)

    def meet(a, b):
        # lowest common ancestor with one long jump a station
        if depth[a] < depth[b]:
            a, b = b, a
        goal = depth[b]
        while depth[a] > goal:
            a = jump[a] if depth[jump[a]] >= goal else up[a]
        while a != b:
            if jump[a] != jump[b]:
                a, b = jump[a], jump[b]
            else:
                a, b = up[a], up[b]
        return a

    # up[v]: the last station that all the routes to v pass, folded over the tracks into v
    order = [1]
    up[1] = 1
    for v in order:
        if v != 1:
            p = up[v]
            j = jump[p]
            jump[v] = jump[j] if depth[p] - depth[j] == depth[j] - depth[jump[j]] else p
            depth[v] = depth[p] + 1  # viz: hang
        for x in out[v]:
            up[x] = meet(up[x], v) if up[x] else v
            waiting[x] -= 1
            if waiting[x] == 0:
                order.append(x)
    # when[v]: the place of v in a walk over the tree
    size, when, free = [1] * (n + 1), [0] * (n + 1), [1] * (n + 1)
    for v in reversed(order):
        size[up[v]] += size[v]
    for v in order[1:]:
        p = up[v]
        when[v] = free[p]
        free[p] += size[v]
        free[v] = when[v] + 1
    answer = []
    for r, teams in crews:
        teams = sorted(teams, key=when.__getitem__)
        total = 0
        for a, b in zip(teams, teams[r - 1:]):
            total += depth[meet(a, b)]
        for a, b in zip(teams, teams[r:]):
            total -= depth[meet(a, b)]
        answer.append(total)
    return answer


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[:2]
    end = 2 + 2 * m
    crews, at = [], end + 1
    for _ in range(data[end]):
        k = data[at]
        crews.append((data[at + 1], data[at + 2:at + 2 + k]))
        at += 2 + k
    print(*risky_stations(n, list(zip(data[2:end:2], data[3:end:2])), crews), sep="\n")


main()
