def reaches(n, tunnels, skip, a, b):
    near = [[] for _ in range(n + 1)]
    for i, (u, v) in tunnels.items():
        if i != skip:
            near[u].append(v)
            near[v].append(u)
    seen = {a}
    todo = [a]
    while todo:
        for v in near[todo.pop()]:
            if v not in seen:
                seen.add(v)
                todo.append(v)
    return b in seen


def main():
    n, m, q = map(int, input().split())
    is_open = {}
    for i in range(1, m + 1):
        is_open[i] = tuple(map(int, input().split()))
    made = m
    for _ in range(q):
        e = list(map(int, input().split()))
        if e[0] == 1:
            made += 1
            is_open[made] = (e[1], e[2])
        elif e[0] == 2:
            del is_open[e[1]]
        elif not reaches(n, is_open, 0, e[1], e[2]):
            print(-1)
        else:
            print(sum(not reaches(n, is_open, i, e[1], e[2]) for i in is_open))


main()
