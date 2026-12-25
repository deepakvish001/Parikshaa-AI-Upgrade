import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    near = [[] for _ in range(n + 1)]
    pos = 2
    out = []
    thrown = 0
    for _ in range(q):
        kind, a, b = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        high = {a: 0}
        todo = [a]
        while todo and b not in high:
            x = todo.pop()
            for y, step in near[x]:
                if y not in high:
                    high[y] = high[x] + step
                    todo.append(y)
        if kind == 2:
            out.append(str(high[b]) if b in high else "unknown")
            continue
        d = int(data[pos])
        pos += 1
        if b in high and high[b] != d:
            thrown += 1
        elif b not in high:
            near[a].append((b, d))
            near[b].append((a, -d))
    out.append(str(thrown))
    print("\n".join(out))


main()
