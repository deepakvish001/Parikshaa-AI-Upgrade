import sys


def fewest_a(n, rules, given):
    # rules: list of (u, v, w). given: list of (x, "A" or "B"). Return the number or -1.
    near = [[] for _ in range(n + 1)]
    for u, v, w in rules:
        near[u].append((v, w))
        near[v].append((u, w))
    fixed = [-1] * (n + 1)
    for x, s in given:
        fixed[x] = 0 if s == "A" else 1
    side = [-1] * (n + 1)
    total = 0
    for start in range(1, n + 1):
        if side[start] >= 0:
            continue
        side[start] = 0
        group = [start]
        size = [0, 0]
        flips = set()
        for u in group:
            size[side[u]] += 1
            if fixed[u] >= 0:
                flips.add(side[u] ^ fixed[u])
            for v, w in near[u]:
                if side[v] < 0:
                    side[v] = side[u] ^ w  # viz: colour
                    group.append(v)
                elif side[v] != side[u] ^ w:
                    return -1
        if len(flips) > 1:
            return -1
        total += size[flips.pop()] if flips else min(size)  # viz: group
    return total


def main():
    data = sys.stdin.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    end = 3 + 3 * m
    rules = [(int(data[i]), int(data[i + 1]), int(data[i + 2])) for i in range(3, end, 3)]
    given = [(int(data[end + 2 * i]), data[end + 2 * i + 1]) for i in range(k)]
    print(fewest_a(n, rules, given))


main()
