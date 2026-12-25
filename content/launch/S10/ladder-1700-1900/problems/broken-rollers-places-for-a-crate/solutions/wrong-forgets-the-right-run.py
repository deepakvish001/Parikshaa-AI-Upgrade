import sys


def count_places(n, breaks, asks):
    parent = [0] * (n + 2)
    length = [0] * (n + 2)
    how_many = [0] * (n + 1)
    total = [0] * (n + 1)
    runs, rollers = 0, 0

    def find(v):
        while parent[v] != v:
            parent[v] = parent[parent[v]]
            v = parent[v]
        return v

    def note(size, sign):
        nonlocal runs, rollers
        runs += sign
        rollers += sign * size
        i = size
        while i <= n:
            how_many[i] += sign
            total[i] += sign * size
            i += i & -i

    def join(v):
        parent[v] = v
        length[v] = 1
        for side in (v - 1, v + 1):
            if 1 <= side <= n and parent[side]:
                other = find(side)
                if side < v:
                    note(length[other], -1)
                parent[other] = v
                length[v] += length[other]
        note(length[v], 1)

    broken = set(breaks)
    for v in range(1, n + 1):
        if v not in broken:
            join(v)
    now = len(breaks)
    answers = [0] * len(asks)
    for i in sorted(range(len(asks)), key=lambda i: -asks[i][0]):
        t, need = asks[i]
        while now > t:
            now -= 1
            join(breaks[now])  # viz: repair
        short_runs, short_total, j = 0, 0, need - 1
        while j > 0:
            short_runs += how_many[j]
            short_total += total[j]
            j -= j & -j
        answers[i] = rollers - short_total - (need - 1) * (runs - short_runs)  # viz: ask
    return answers


def main():
    data = sys.stdin.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    breaks = [int(x) for x in data[3:3 + m]]
    at = 3 + m
    asks = [(int(data[at + 2 * i]), int(data[at + 2 * i + 1])) for i in range(q)]
    print("\n".join(map(str, count_places(n, breaks, asks))))


main()
