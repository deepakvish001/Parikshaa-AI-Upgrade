import sys


def place_machines(n, parent, value):
    # parent[i] and value[i] for stall i (index 0 unused). Return (total, machines).
    off_total = [0] * (n + 1)
    off_count = [0] * (n + 1)
    on_total = list(value)
    on_count = [-1] * (n + 1)
    gain = [None] * (n + 1)
    total = [0] * (n + 1)
    for v in range(n, 0, -1):
        off = (off_total[v], off_count[v])
        alone = (on_total[v], on_count[v])
        best = max(off, alone)
        if gain[v] is not None:
            best = max(best, (alone[0] + gain[v][0], alone[1] + gain[v][1]))
        total[v] = best[0]  # viz: stall
        if v == 1:
            return best[0], -best[1]
        p = parent[v]
        # parent without a machine takes the best of this child
        off_total[p] += best[0]
        off_count[p] += best[1]
        # parent with a machine: this child has none, unless it is the one pair
        on_total[p] += off[0]
        on_count[p] += off[1]
        with_machine = alone if gain[v] is None else max(alone, (alone[0] + gain[v][0], alone[1] + gain[v][1]))
        step = (with_machine[0] - off[0], with_machine[1] - off[1])
        if gain[p] is None or step > gain[p]:
            gain[p] = step


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    value = [0] + d[1:n + 1]
    parent = [0, 0] + d[n + 1:]
    print(*place_machines(n, parent, value))


main()
