import sys


def parts(n, links, skip_same):
    # strong components of links[u] = [(v, track)]; with skip_same a track is not used back
    index, low, comp = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
    pos, via = [0] * (n + 1), [-1] * (n + 1)
    stack, timer, count = [], 0, 0
    for start in range(1, n + 1):
        if index[start]:
            continue
        todo = [start]
        while todo:
            u = todo[-1]
            if not index[u]:
                timer += 1
                index[u] = low[u] = timer
                stack.append(u)
            if pos[u] < len(links[u]):
                v, e = links[u][pos[u]]
                pos[u] += 1
                if skip_same and e == via[u]:
                    continue
                if not index[v]:
                    via[v] = e
                    todo.append(v)
                elif not comp[v]:
                    low[u] = min(low[u], index[v])
                continue
            todo.pop()
            if low[u] == index[u]:
                count += 1
                while True:
                    x = stack.pop()
                    comp[x] = count  # viz: close
                    if x == u:
                        break
            if todo:
                low[todo[-1]] = min(low[todo[-1]], low[u])
    return comp, count


def yatra_plan(n, tracks):
    # tracks holds (u, v, t): t = 1 is one-way u to v, t = 2 is two-way. Return (circles, largest).
    arcs = [[] for _ in range(n + 1)]
    for e, (u, v, t) in enumerate(tracks):
        arcs[u].append((v, e))
        if t == 2:
            arcs[v].append((u, e))
    links = [[] for _ in range(n + 1)]
    for e, (u, v, t) in enumerate(tracks):
        links[u].append((v, e))
        links[v].append((u, e))
    two, _ = parts(n, links, True)
    keep = [[] for _ in range(n + 1)]
    for e, (u, v, t) in enumerate(tracks):
        if two[u] == two[v]:
            keep[u].append((v, e))
            if t == 2:
                keep[v].append((u, e))
    circle, count = parts(n, keep, False)
    size = [0] * (count + 1)
    for x in range(1, n + 1):
        size[circle[x]] += 1
    return count, max(size)


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    rest = [int(x) for x in data[2:]]
    print(*yatra_plan(n, list(zip(rest[0::3], rest[1::3], rest[2::3]))))


main()
