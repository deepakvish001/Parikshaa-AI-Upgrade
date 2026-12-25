import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    near = [[] for _ in range(n + 1)]
    at = 2
    for _ in range(n - 1):
        u, v = data[at], data[at + 1]
        at += 2
        near[u].append(v)
        near[v].append(u)

    def route(a, b):
        came = {b: 0}
        todo = [b]
        for x in todo:
            if x == a:
                break
            for y in near[x]:
                if y not in came:
                    came[y] = x
                    todo.append(y)
        out = [a]
        while out[-1] != b:
            out.append(came[out[-1]])
        return out

    for _ in range(q):
        s1, a, b, s2, c, d = data[at:at + 6]
        at += 6
        first, second = route(a, b), route(c, d)
        rooms = {(s2 + i) * 2: x for i, x in enumerate(second)}
        halves = {(s2 + i) * 2: (x, y) for i, (x, y) in enumerate(zip(second, second[1:]))}
        best = []
        for i, x in enumerate(first):
            t = (s1 + i) * 2
            if rooms.get(t) == x:
                best.append(t)
        for i, (x, y) in enumerate(zip(first, first[1:])):
            t = (s1 + i) * 2
            for start in (t - 2, t - 1, t, t + 1, t + 2):
                other = halves.get(start)
                if other == (y, x):
                    both = (t + start + 2) // 2
                    if t <= both <= t + 2 and start <= both <= start + 2:
                        best.append(both)
            if (s1 - s2 + i) >= 0 and halves.get(t) == (x, y):
                best.append(t)
        print(min(best, default=-1))


main()
