import sys


def main():
    data = iter(sys.stdin.read().split())
    n, q = int(next(data)), int(next(data))
    near = [[] for _ in range(n + 1)]

    def colours(a):
        seen = {a: 0}
        todo = [a]
        while todo:
            u = todo.pop()
            for v, w in near[u]:
                if v not in seen:
                    seen[v] = seen[u] ^ w
                    todo.append(v)
        return seen

    false = 0
    for _ in range(q):
        t, a, b = int(next(data)), int(next(data)), int(next(data))
        seen = colours(a)
        if t == 3:
            print("unknown" if b not in seen else "different" if seen[b] else "same")
        elif b in seen:
            false += seen[b] != t - 1
        else:
            near[a].append((b, t - 1))
            near[b].append((a, t - 1))
    done = set()
    ways = 1
    for s in range(1, n + 1):
        if s not in done:
            done.update(colours(s))
            ways = ways * 2 % 1000000007
    print(false, ways)


main()
