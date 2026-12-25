import sys


def main():
    ks = [int(x) for x in sys.stdin.read().split()][1:]
    top = max(ks)
    how = {(1, 1): None}
    sizes = [[], [(1, 1)]]
    first = {1: (1, 1)}
    while any(k not in first for k in ks):
        new = []
        s = len(sizes)
        for i in range(1, s):
            for x, y in sizes[i]:
                for a, b in sizes[s - i]:
                    pair = (x * a + y * b, y * a)
                    if pair[0] <= top and pair not in how:
                        how[pair] = ((x, y), (a, b))
                        first.setdefault(pair[0], pair)
                        new.append(pair)
        sizes.append(new)

    def build(pair, edges):
        # number the members of this tree, return its root
        if how[pair] is None:
            edges[0] += 1
            return edges[0]
        root = build(how[pair][0], edges)
        child = build(how[pair][1], edges)
        edges.append((root, child))
        return root

    for k in ks:
        edges = [0]
        build(first[k], edges)
        print(edges[0])
        for e in edges[1:]:
            print(*e)


main()
