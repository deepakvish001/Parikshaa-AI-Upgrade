import sys


def tell_apart(n, m, lamp, go):
    # lamp[s] is 0 or 1; go[s][j] is the next setting (all from 0). Return (sum, never).
    columns = [[go[s][j] for s in range(n)] for j in range(m)]
    group = lamp[:]
    together = []
    for _ in range(n.bit_length() + 1):
        size = {}
        for g in group:
            size[g] = size.get(g, 0) + 1
        pairs = sum(k * (k - 1) // 2 for k in size.values())
        if together and together[-1] == pairs:
            break
        together.append(pairs)  # viz: round
        keys = zip(group, *[[group[s] for s in column] for column in columns])
        ids = {}
        group = [ids.setdefault(key, len(ids)) for key in keys]
    never = together[-1]
    return sum(together) - never * len(together), never


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    lamp = data[2:2 + n]
    at = 2 + n
    go = [[x - 1 for x in data[at + m * s:at + m * s + m]] for s in range(n)]
    print(*tell_apart(n, m, lamp, go))


main()
