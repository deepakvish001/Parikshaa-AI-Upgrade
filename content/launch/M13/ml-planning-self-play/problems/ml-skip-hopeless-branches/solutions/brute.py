import sys


INF = 10 ** 9


def nexts(cells, path, greedy):
    r, c = path[-1]
    found = []
    for place, (dr, dc) in enumerate([(-1, 0), (0, 1), (1, 0), (0, -1)]):
        a, b = r + dr, c + dc
        if 0 <= a < len(cells) and 0 <= b < len(cells[0]) and (a, b) not in path:
            found.append((-cells[a][b] if greedy else 0, place, (a, b)))
    return [spot for _, _, spot in sorted(found)]


def lead_of(cells, path):
    gains = [cells[r][c] for r, c in path[1:]]
    return sum(gains[0::2]) - sum(gains[1::2])


def truth(cells, path, m, greedy):
    ways = nexts(cells, path, greedy) if len(path) <= m else []
    if not ways:
        return lead_of(cells, path)
    leads = [truth(cells, path + [w], m, greedy) for w in ways]
    return max(leads) if len(path) % 2 == 1 else min(leads)


def looked(cells, path, m, greedy, low, high):
    if low >= high:
        return 0
    ways = nexts(cells, path, greedy) if len(path) <= m else []
    if not ways:
        return 1
    count = 0
    for w in ways:
        count += looked(cells, path + [w], m, greedy, low, high)
        lead = truth(cells, path + [w], m, greedy)
        if len(path) % 2 == 1:
            low = max(low, lead)
        else:
            high = min(high, lead)
    return count


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        R, C, m, greedy, r, c = data[at:at + 6]
        at += 6
        cells = [data[at + i * C:at + (i + 1) * C] for i in range(R)]
        at += R * C
        path = [(r, c)]
        print(truth(cells, path, m, greedy), looked(cells, path, m, greedy, -INF, INF))


main()
