import sys


def pair_weights(n, events):
    # events is a list of (kind, a, b, s), with s = 0 for a question. Return the answers.
    parent = list(range(n + 1))
    sign = [1] * (n + 1)
    offset = [0] * (n + 1)
    known = [None] * (n + 1)

    def find(v):
        path = []
        while parent[v] != v:
            path.append(v)
            v = parent[v]
        for u in reversed(path):
            p = parent[u]
            if p != v:
                offset[u] += sign[u] * offset[p]
                sign[u] *= sign[p]
                parent[u] = v
        return v

    answers = []
    for kind, a, b, s in events:
        ra, rb = find(a), find(b)  # viz: event
        sa, da = sign[a], offset[a]
        sb, db = sign[b], offset[b]
        if kind == "?":
            if ra == rb and sa != sb:
                answers.append(da + db)
            elif known[ra] is not None and known[rb] is not None:
                answers.append(sa * known[ra] + da + sb * known[rb] + db)
            else:
                answers.append(-1)
        elif ra != rb:
            parent[rb] = ra
            sign[rb] = -sa * sb
            offset[rb] = sb * (s - da - db)
            if known[ra] is None and known[rb] is not None:
                known[ra] = (known[rb] - offset[rb]) * sign[rb]
        elif sa == sb:
            known[ra] = sa * (s - da - db) // 2
    return answers


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    events = []
    at = 2
    for _ in range(q):
        kind, a, b = data[at], int(data[at + 1]), int(data[at + 2])
        at += 3
        s = 0
        if kind == "+":
            s = int(data[at])
            at += 1
        events.append((kind, a, b, s))
    print("\n".join(map(str, pair_weights(n, events))))


main()
