import sys


def find(parent, above, x):
    path = []
    while parent[x] != x:
        path.append(x)
        x = parent[x]
    total = 0
    for v in reversed(path):
        total += above[v]
        above[v] = total
        parent[v] = x
    return x


def height_reports(n, lines):
    parent = list(range(n + 1))
    above = [0] * (n + 1)
    out = []
    thrown = 0
    for line in lines:
        kind, a, b = line[0], line[1], line[2]
        ra = find(parent, above, a)
        rb = find(parent, above, b)  # viz: line
        if kind == 2:
            out.append(str(above[b] - above[a]) if ra == rb else "unknown")
        elif ra != rb:
            parent[rb] = ra
            above[rb] = above[a] + line[3] - above[b]
        elif above[b] - above[a] != line[3]:
            thrown += 1
    out.append(str(thrown))
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    lines = []
    pos = 2
    for _ in range(q):
        size = 4 if data[pos] == 1 else 3
        lines.append(data[pos:pos + size])
        pos += size
    print("\n".join(height_reports(n, lines)))


main()
