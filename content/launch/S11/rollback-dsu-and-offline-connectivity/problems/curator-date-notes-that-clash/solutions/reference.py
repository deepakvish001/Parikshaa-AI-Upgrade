import sys


def date_notes(n, lines):
    # lines[i] is ("+", u, v, d), ("-", j) or ("?", u, v). Return the answers as strings.
    q = len(lines)
    start, end, notes = [], [], []
    for i, line in enumerate(lines):
        if line[0] == "+":
            notes.append(line[1:])
            start.append(i)
            end.append(q)
        elif line[0] == "-":
            end[line[1] - 1] = i
    tree = [[] for _ in range(4 * q)]

    def place(node, low, high, first, last, note):
        if first <= low and high <= last:
            tree[node].append(note)
            return
        mid = (low + high) // 2
        if first <= mid:
            place(2 * node, low, mid, first, last, note)
        if last > mid:
            place(2 * node + 1, mid + 1, high, first, last, note)

    for j, note in enumerate(notes):
        place(1, 0, q - 1, start[j], end[j] - 1, note)

    parent = list(range(n + 1))
    size = [1] * (n + 1)
    step = [0] * (n + 1)
    bad = [0] * (n + 1)
    history = []
    out = []

    def find(x):
        year = 0
        while parent[x] != x:
            year += step[x]
            x = parent[x]
        return x, year

    def add(u, v, d):
        a, year_u = find(u)
        b, year_v = find(v)
        if a == b:
            if year_v - year_u != d:
                bad[a] += 1
                history.append((0, a))
            return
        shift = year_u + d - year_v
        if size[a] < size[b]:
            a, b = b, a
            shift = -shift
        parent[b] = a
        step[b] = shift  # viz: join
        size[a] += size[b]
        bad[a] += bad[b]
        history.append((b, a))

    def walk(node, low, high):
        mark = len(history)
        for u, v, d in tree[node]:
            add(u, v, d)
        if low < high:
            mid = (low + high) // 2
            walk(2 * node, low, mid)
            walk(2 * node + 1, mid + 1, high)
        elif lines[low][0] == "?":
            a, year_u = find(lines[low][1])
            b, year_v = find(lines[low][2])
            text = "unknown" if a != b else "clash" if bad[a] else str(year_v - year_u)
            out.append(text)  # viz: ask
        while len(history) > mark:
            child, root = history.pop()
            if child == 0:
                bad[root] -= 1
            else:
                parent[child] = child
                step[child] = 0
                size[root] -= size[child]
                bad[root] -= bad[child]

    walk(1, 0, q - 1)
    return out


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    at = 2
    lines = []
    for _ in range(q):
        kind = data[at]
        width = {"+": 3, "-": 1, "?": 2}[kind]
        lines.append((kind,) + tuple(int(x) for x in data[at + 1:at + 1 + width]))
        at += 1 + width
    print("\n".join(date_notes(n, lines)))


main()
