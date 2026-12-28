import sys


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        C, H, W, L = (int(next(data)) for _ in range(4))
        sizes = [(int(next(data)), int(next(data))) for _ in range(L)]
        wall = {}
        for c in range(C):
            for i in range(H):
                for j in range(W):
                    wall[c, i, j] = int(next(data))
        weight, order = {}, []
        have = C
        for l, (G, k) in enumerate(sizes):
            for o in range(G):
                for c in range(have):
                    for a in range(k):
                        order.append([(l, o, c, a, b) for b in range(k)])
                        for b in range(k):
                            weight[l, o, c, a, b] = int(next(data))
            have += G
        tape = []
        seen = C
        for l, (G, k) in enumerate(sizes):
            for o in range(G):
                for i in range(H):
                    for j in range(W):
                        total = 0
                        for c in range(seen):
                            for a in range(k):
                                for b in range(k):
                                    source = (c, i + a - k // 2, j + b - k // 2)
                                    if wall.get(source, 0) > 0:
                                        total += wall[source] * weight[l, o, c, a, b]
                                        tape.append(((seen + o, i, j), source, (l, o, c, a, b)))
                        wall[seen + o, i, j] = total
            seen += G
        blame = {}
        for c in range(seen):
            for i in range(H):
                for j in range(W):
                    blame[c, i, j] = int(next(data))
        change = dict.fromkeys(weight, 0)
        for target, source, name in reversed(tape):
            blame[source] += blame[target] * weight[name]
            change[name] += blame[target] * wall[source]
        for table, count in ((wall, seen), (blame, C)):
            for c in range(count):
                for i in range(H):
                    print(*(table[c, i, j] for j in range(W)))
        for names in order:
            print(*(change[name] for name in names))


main()
