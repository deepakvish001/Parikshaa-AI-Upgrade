import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    near = [[] for _ in range(n + 1)]
    for i in range(n - 1):
        u, v = int(data[1 + 2 * i]), int(data[2 + 2 * i])
        near[u].append(v)
        near[v].append(u)

    def mover_wins(at, used):
        for v in near[at]:
            if v not in used and not mover_wins(v, used | {v}):
                return True
        return False

    good = [s for s in range(1, n + 1) if mover_wins(s, {s})]
    print(len(good), good[0] if good else 0)


main()
