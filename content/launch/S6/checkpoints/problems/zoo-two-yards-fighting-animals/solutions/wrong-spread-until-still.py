import sys


def main():
    d = sys.stdin.read().split()
    n, m = int(d[0]), int(d[1])
    edges = [(int(d[2 + 2 * i]), int(d[3 + 2 * i])) for i in range(m)]
    lab = {(v, s): 2 * v + s for v in range(1, n + 1) for s in (0, 1)}
    changed = True
    while changed:
        changed = False
        for u, v in edges:
            for a, b in (((u, 0), (v, 1)), ((u, 1), (v, 0))):
                low = min(lab[a], lab[b])
                if lab[a] != low or lab[b] != low:
                    lab[a] = lab[b] = low
                    changed = True
    vet = 0
    sides = {}
    for v in range(1, n + 1):
        a, b = lab[(v, 0)], lab[(v, 1)]
        if a == b:
            vet += 1
        else:
            pair = sides.setdefault(min(a, b), [0, 0])
            pair[0 if a < b else 1] += 1
    print(vet, sum(max(p) for p in sides.values()))


main()
