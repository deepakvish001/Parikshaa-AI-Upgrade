import sys


def must_pass(n, lines):
    # lines is a list of pairs (u, v). Return the list of critical substations, or None for no route.
    after = [[] for _ in range(n + 1)]
    before = [[] for _ in range(n + 1)]
    waiting = [0] * (n + 1)
    for u, v in lines:
        after[u].append(v)
        before[v].append(u)
        waiting[v] += 1
    order = [i for i in range(1, n + 1) if waiting[i] == 0]
    for a in order:
        for b in after[a]:
            waiting[b] -= 1
            if waiting[b] == 0:
                order.append(b)
    marks = []
    for start, near in ((1, after), (n, before)):
        seen = [False] * (n + 1)
        seen[start] = True
        todo = [start]
        for a in todo:
            for b in near[a]:
                if not seen[b]:
                    seen[b] = True
                    todo.append(b)
        marks.append(seen)
    if not marks[0][n]:
        return None
    route = [v for v in order if marks[0][v] and marks[1][v]]
    place = [-1] * (n + 1)
    for i, v in enumerate(route):
        place[v] = i
    critical, far = [], 0
    for i, v in enumerate(route):
        if far <= i and v != 1 and v != n:
            critical.append(v)  # viz: keep
        for b in after[v]:
            if place[b] > far:
                far = place[b]  # viz: far
    return critical


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    lines = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]
    critical = must_pass(n, lines)
    if critical is None:
        print(-1)
    else:
        print(len(critical), *critical)


main()
