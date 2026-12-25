import sys


def weigh_boxes(n, lines):
    # lines holds (1, a, b, w) or (2, a, b). Return the list of output lines.
    parent = list(range(n + 1))
    extra = [0] * (n + 1)

    def find(x):
        path = []
        while parent[x] != x:
            path.append(x)
            x = parent[x]
        total = 0
        for y in reversed(path):
            total += extra[y]
            extra[y] = total
            parent[y] = x
        return x

    out = []
    thrown = 0
    for line in lines:
        a, b = line[1], line[2]
        ra, rb = find(a), find(b)  # viz: line
        if line[0] == 2:
            out.append(str(extra[b] - extra[a]) if ra == rb else "?")
        elif ra == rb:
            if extra[b] - extra[a] != line[3]:
                thrown += 1
        else:
            parent[rb] = ra
            extra[rb] = extra[a] + line[3] - extra[b]
    out.append(str(thrown))
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    at = 2
    lines = []
    for _ in range(q):
        size = 4 if data[at] == 1 else 3
        lines.append(tuple(data[at:at + size]))
        at += size
    print("\n".join(weigh_boxes(n, lines)))


main()
