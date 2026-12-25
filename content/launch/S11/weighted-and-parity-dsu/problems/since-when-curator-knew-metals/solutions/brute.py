import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    pos = 2
    accepted = []

    def search(graph, a, b):
        seen = {a: 0}
        todo = [a]
        while todo:
            u = todo.pop()
            for v, t in graph.get(u, []):
                if v not in seen:
                    seen[v] = seen[u] ^ t
                    todo.append(v)
        return seen.get(b)

    def add(graph, a, b, t):
        graph.setdefault(a, []).append((b, t))
        graph.setdefault(b, []).append((a, t))

    everything = {}
    for line in range(1, q + 1):
        kind, a, b = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        if kind == 1:
            t = int(data[pos])
            pos += 1
            known = search(everything, a, b)
            if known is None or known == t:
                accepted.append((line, a, b, t))
                add(everything, a, b, t)
            continue
        if a == b:
            print("0 same")
            continue
        graph = {}
        for when, x, y, t in accepted:
            add(graph, x, y, t)
            found = search(graph, a, b)
            if found is not None:
                print(when, "different" if found else "same")
                break
        else:
            print("unknown")


main()
