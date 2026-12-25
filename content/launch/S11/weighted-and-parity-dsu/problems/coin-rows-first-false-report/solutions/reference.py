import sys


def block_reports(n, lines):
    # lines holds (kind, a, b, length, d); length and d are 0 for a question. Return the output lines joined by "\n".
    levels = n.bit_length()
    parent = [list(range(n + 1)) for _ in range(levels)]
    size = [[1] * (n + 1) for _ in range(levels)]
    shift = [[0] * (n + 1) for _ in range(levels)]

    def join(k, a, b, d):
        gap = b - a
        todo = [a]
        while todo:
            up, extra, count = parent[k], shift[k], size[k]
            half = (1 << k) >> 1
            deeper = []
            for x in todo:
                u, v = x, x + gap
                px = py = 0
                while up[u] != u:
                    px += extra[u]
                    u = up[u]
                while up[v] != v:
                    py += extra[v]
                    v = up[v]
                if u == v:
                    if py - px != d:
                        return False
                    continue
                if count[u] < count[v]:
                    up[u] = v
                    extra[u] = py - px - d
                    count[v] += count[u]
                else:
                    up[v] = u
                    extra[v] = px - py + d
                    count[u] += count[v]
                if k:
                    deeper.append(x)
                    deeper.append(x + half)
            todo = deeper
            k -= 1
        return True

    single = parent[0]
    out = []
    bad = 0
    for line, (kind, a, b, length, d) in enumerate(lines, 1):
        if kind == 1:
            k = length.bit_length() - 1
            rest = length - (1 << k)
            if not (join(k, a, b, d) and join(k, a + rest, b + rest, d)):  # viz: report
                bad = line
                break
        else:
            up, extra = single, shift[0]
            pa = pb = 0
            while up[a] != a:
                pa += extra[a]
                a = up[a]
            while up[b] != b:
                pb += extra[b]
                b = up[b]
            out.append(str(pb - pa) if a == b else "?")  # viz: ask
    out.append(str(bad))
    return "\n".join(out)


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    pos = 2
    lines = []
    for _ in range(q):
        if data[pos] == "1":
            lines.append(tuple(map(int, data[pos:pos + 5])))
            pos += 5
        else:
            lines.append((2, int(data[pos + 1]), int(data[pos + 2]), 0, 0))
            pos += 3
    print(block_reports(n, lines))


main()
