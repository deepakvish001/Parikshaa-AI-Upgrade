import sys


def narrowest_set(x, y, rules):
    # rules holds (i, s, j, t) with bells from 1 and recipes 1 or 2. Return the smallest spread or -1.
    n = len(x)
    value = []
    for a, b in zip(x, y):
        value.append(a)
        value.append(b)
    size = 2 * n
    after = [[] for _ in range(size)]
    for i, s, j, t in rules:
        a = 2 * (i - 1) + s - 1
        b = 2 * (j - 1) + t - 1
        after[a].append(b ^ 1)
        after[b].append(a ^ 1)

    def works(low, high):
        inside = [low <= v <= high for v in value]
        for v in range(0, size, 2):
            if not inside[v] and not inside[v + 1]:
                return False
        graph = [after[v] if inside[v] else after[v] + [v ^ 1] for v in range(size)]
        number = [0] * size
        least = [0] * size
        group = [0] * size
        stack = []
        clock = groups = 0
        for start in range(size):
            if number[start]:
                continue
            clock += 1
            number[start] = least[start] = clock
            stack.append(start)
            work = [(start, iter(graph[start]))]
            while work:
                v, rest = work[-1]
                for u in rest:
                    if not number[u]:
                        clock += 1
                        number[u] = least[u] = clock
                        stack.append(u)
                        work.append((u, iter(graph[u])))
                        break
                    if not group[u] and number[u] < least[v]:
                        least[v] = number[u]
                else:
                    work.pop()
                    if least[v] == number[v]:
                        groups += 1
                        while True:
                            u = stack.pop()
                            group[u] = groups
                            if u == v:
                                break
                    if work and least[v] < least[work[-1][0]]:
                        least[work[-1][0]] = least[v]
        return all(group[v] != group[v + 1] for v in range(0, size, 2))

    pitches = sorted(set(value))
    best = -1
    for low in range(len(pitches)):
        high = low
        for other in range(low, len(pitches)):
            if works(pitches[low], pitches[other]):
                gap = pitches[other] - pitches[low]
                if best < 0 or gap < best:
                    best = gap
    high = 0
    for low in range(0):
        while high < len(pitches) and not works(pitches[low], pitches[high]):
            high += 1  # viz: grow
        if high == len(pitches):
            break
        spread = pitches[high] - pitches[low]
        if best < 0 or spread < best:
            best = spread  # viz: keep
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    x = data[2:2 + 2 * n:2]
    y = data[3:3 + 2 * n:2]
    at = 2 + 2 * n
    rules = [tuple(data[at + 4 * r:at + 4 * r + 4]) for r in range(m)]
    print(narrowest_set(x, y, rules))


main()
