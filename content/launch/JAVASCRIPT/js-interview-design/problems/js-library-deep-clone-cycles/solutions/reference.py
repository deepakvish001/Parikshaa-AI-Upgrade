import sys


def main():
    lines = sys.stdin.read().split("\n")
    n, q = map(int, lines[0].split())
    nodes = []

    def value(w):
        return ("ref", int(w[1:])) if w.startswith("@") else int(w)

    for row in lines[1:n + 1]:
        t, k, *rest = row.split()
        if t in "AS":
            entries = [value(w) for w in rest]
        elif t == "M":
            entries = [[value(rest[2 * j]), value(rest[2 * j + 1])] for j in range(int(k))]
        else:
            entries = [[rest[2 * j], value(rest[2 * j + 1])] for j in range(int(k))]
        nodes.append([t, entries])

    def order(g):
        found = [0]
        number = {0: 0}
        i = 0
        while i < len(found):
            t, entries = g[found[i]]
            flat = entries if t in "AS" else [x for pair in entries for x in pair]
            for x in flat:
                if isinstance(x, tuple) and x[1] not in number:
                    number[x[1]] = len(found)
                    found.append(x[1])
            i += 1
        return found, number

    def show(g, out):
        found, number = order(g)
        out.append(str(len(found)))
        for node in found:
            t, entries = g[node]
            flat = entries if t in "AS" else [x for pair in entries for x in pair]
            words = [f"@{number[x[1]]}" if isinstance(x, tuple) else str(x) for x in flat]
            out.append(" ".join([t, str(len(entries))] + words))

    spare = [[t, [e if t in "AS" else list(e) for e in entries]] for t, entries in nodes]
    targets = order(spare)[0]
    for row in lines[n + 1:n + 1 + q]:
        i, x = map(int, row.split())
        if i >= len(targets):
            continue
        t, entries = spare[targets[i]]
        if t == "A":
            entries.append(x)
        elif t == "S":
            if x not in entries:
                entries.append(x)
        else:
            key = x if t == "M" else "new"
            for pair in entries:
                if pair[0] == key:
                    pair[1] = x
                    break
            else:
                entries.append([key, x])
    out = []
    show(nodes, out)
    show(spare, out)
    out.append("shared 0")
    print("\n".join(out))


main()
