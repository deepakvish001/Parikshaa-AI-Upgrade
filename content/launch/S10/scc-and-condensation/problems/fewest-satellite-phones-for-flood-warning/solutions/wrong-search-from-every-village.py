import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    cost = [0] + [int(x) for x in data[2:2 + n]]
    radio = [0] + [int(x) for x in data[2 + n:2 + 2 * n]]
    rest = [int(x) for x in data[2 + 2 * n:]]
    out = [[] for _ in range(n + 1)]
    into = [[] for _ in range(n + 1)]
    for u, v in zip(rest[0::2], rest[1::2]):
        out[u].append(v)
        into[v].append(u)

    def reach(start, adj):
        seen = {start}
        todo = [start]
        while todo:
            u = todo.pop()
            for v in adj[u]:
                if v not in seen:
                    seen.add(v)
                    todo.append(v)
        return seen

    done = set()
    phones = total = 0
    for x in range(1, n + 1):
        if x in done:
            continue
        back = reach(x, into)
        ahead = reach(x, out)
        if back <= ahead:
            done |= back
            if not any(radio[y] for y in back):
                phones += 1
                total += min(cost[y] for y in back)
    print(phones, total)


main()
