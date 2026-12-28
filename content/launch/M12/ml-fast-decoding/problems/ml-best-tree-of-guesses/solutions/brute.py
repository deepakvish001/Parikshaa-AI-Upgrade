import sys


def all_trees(B, N, D):
    seen = {frozenset()}
    layer = [frozenset()]
    for _ in range(N):
        fresh = []
        for tree in layer:
            for parent in list(tree) + [()]:
                if len(parent) == D:
                    continue
                for i in range(B):
                    node = parent + (i,)
                    if node not in tree:
                        bigger = tree | {node}
                        if bigger not in seen:
                            seen.add(bigger)
                            fresh.append(bigger)
        layer = fresh
    return seen


KNOWN = {}


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        B, N, D = int(data[at]), int(data[at + 1]), int(data[at + 2])
        c, v = float(data[at + 3]), float(data[at + 4])
        r = [float(x) for x in data[at + 5:at + 5 + B]]
        at += 5 + B
        if (B, N, D) not in KNOWN:
            KNOWN[(B, N, D)] = all_trees(B, N, D)
        rows = []
        for tree in KNOWN[(B, N, D)]:
            tokens = 1.0
            for node in tree:
                chance = 1.0
                for i in node:
                    chance *= r[i]
                tokens += chance
            depth = max([len(node) for node in tree] or [0])
            rows.append((tokens / (1.0 + c * depth + v * len(tree)), len(tree), depth))
        top = max(row[0] for row in rows)
        speed, nodes, depth = min((row for row in rows if row[0] >= top - 1e-9), key=lambda row: (row[1], row[2]))
        print("%.9f %d %d" % (speed, nodes, depth))


main()
