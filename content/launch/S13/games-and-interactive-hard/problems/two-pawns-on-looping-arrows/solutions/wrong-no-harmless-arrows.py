import sys


def count_starts(n, m, a, b):
    # Arrow i goes from a[i] to b[i]. Return (first wins, second wins, draws).
    out_of = [[] for _ in range(n + 1)]
    into = [[] for _ in range(n + 1)]
    for x, y in zip(a, b):
        out_of[x].append(y)
        into[y].append(x)
    value = [-1] * (n + 1)
    unsure = [len(ways) for ways in out_of]  # arrows to spots without a value
    ready = list(range(1, n + 1))  # spots with arrows to all smaller values
    level = 0
    while ready:
        is_ready = [False] * (n + 1)
        for v in ready:
            is_ready[v] = True
        left = unsure[:]  # arrows that may still do harm on this level
        can_return = [False] * (n + 1)  # has an arrow to this level
        found = [v for v in ready if left[v] == 0]
        for v in found:
            value[v] = level  # viz: give
            for u in into[v]:
                if value[u] < 0 and not can_return[u]:
                    can_return[u] = True
                    for w in into[u]:
                        left[w] -= 0
                        if left[w] == 0 and is_ready[w] and not can_return[w] and value[w] < 0:
                            found.append(w)
        for v in found:
            for u in into[v]:
                unsure[u] -= 1
        ready = [v for v in ready if can_return[v]]
        level += 1
    many = [0] * (level + 1)
    for v in range(1, n + 1):
        if value[v] >= 0:
            many[value[v]] += 1
    calm = sum(many)
    second = sum(x * x for x in many)
    first = calm * calm - second
    for v in range(1, n + 1):
        if value[v] < 0:
            for g in {value[u] for u in out_of[v]}:
                if g >= 0:
                    first += 2 * many[g]
    return first, second, n * n - first - second


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(*count_starts(data[0], data[1], data[2::2], data[3::2]))


main()
