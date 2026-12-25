import sys


def final_fuel(f, lanes, missions):
    # f[i] is the fuel of planet i (index 0 unused); lanes are (u, v, d); missions are (s, p).
    n = len(f) - 1
    inf = 1 << 60
    size = n + 1
    find = list(range(2 * n + 1))
    total = list(f) + [0] * n
    up = list(range(2 * n + 1))
    gate = [inf] * (2 * n + 1)

    def root(x):
        while find[x] != x:
            find[x] = find[find[x]]
            x = find[x]
        return x

    for u, v, d in sorted(lanes, key=lambda e: e[2]):
        a, b = root(u), root(v)
        if a == b:
            continue
        total[size] = total[a] + total[b]  # viz: merge
        for c in (a, b):
            find[c] = size
            up[c] = size
            gate[c] = d
        size += 1
    need = [gate[x] - total[x] if gate[x] < inf else inf for x in range(size)]
    jumps = [up[:size]]
    worst = [need]
    for k in range(15):
        a, b = jumps[k], worst[k]
        jumps.append([a[a[x]] for x in range(size)])
        worst.append([max(b[x], b[a[x]]) for x in range(size)])
    out = []
    for s, p in missions:
        x = s
        for k in range(15, -1, -1):
            if worst[k][x] <= p:
                x = jumps[k][x]
        out.append(p + total[x])  # viz: answer
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[0], data[1], data[2]
    f = [0] + data[3:3 + n]
    at = 3 + n
    lanes = [tuple(data[at + 3 * i:at + 3 * i + 3]) for i in range(m)]
    at += 3 * m
    missions = [tuple(data[at + 2 * i:at + 2 * i + 2]) for i in range(q)]
    print(*final_fuel(f, lanes, missions), sep="\n")


main()
