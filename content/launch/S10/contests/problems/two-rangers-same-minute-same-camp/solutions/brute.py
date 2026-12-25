import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    out = [[] for _ in range(n + 1)]
    for i in range(m):
        out[int(data[2 + 2 * i])].append(int(data[3 + 2 * i]))
    reach = []
    for s in range(n + 1):
        seen = {s}
        stack = [s]
        while stack:
            u = stack.pop()
            for v in out[u]:
                if v not in seen:
                    seen.add(v)
                    stack.append(v)
        reach.append(seen)
    total = 0
    for u in range(1, n + 1):
        for v in range(u + 1, n + 1):
            if v not in reach[u] or u not in reach[v]:
                continue
            zone = {w for w in reach[u] if u in reach[w]}
            seen = {(u, v)}
            stack = [(u, v)]
            found = False
            while stack and not found:
                a, b = stack.pop()
                for c in out[a]:
                    for d in out[b]:
                        if c in zone and d in zone and (c, d) not in seen:
                            if c == d:
                                found = True
                            seen.add((c, d))
                            stack.append((c, d))
            total += found
    print(total)


main()
