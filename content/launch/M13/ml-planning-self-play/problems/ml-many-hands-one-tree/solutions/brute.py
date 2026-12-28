import sys


def read_ahead(first, kids, prior, value, rounds, hands, lost, c):
    finished = []
    vain = 0

    def look(move, walking):
        games, points = 0, 0.0
        for path in finished:
            if move in path:
                games += 1
                turns = len(path) - path.index(move)
                points += value[path[-1]] if turns % 2 == 0 else -value[path[-1]]
        for path in walking:
            if move in path:
                games += lost
                points -= lost
        return games, points

    for _ in range(rounds):
        ends = {0}
        for path in finished:
            if kids[path[-1]] > 0:
                ends.add(path[-1])
        walking = []
        for _ in range(hands):
            u, path = 0, []
            while u in ends:
                seen = [look(m, walking) for m in range(first[u], first[u] + kids[u])]
                total = sum(g for g, _ in seen)
                scores = []
                for i, (g, w) in enumerate(seen):
                    mean = w / g if g else 0.0
                    scores.append(mean + c * prior[first[u] + i] * (1 + total) ** 0.5 / (1 + g))
                top = max(scores)
                i = 0
                while scores[i] < top - 1e-9:
                    i += 1
                u = first[u] + i
                path.append(u)
            walking.append(path)
        stopped = set()
        for path in walking:
            if path[-1] in stopped:
                vain += 1
            else:
                stopped.add(path[-1])
                finished.append(path)
    result = [look(m, []) for m in range(first[0], first[0] + kids[0])]
    return [g for g, _ in result], [w / g if g else 0.0 for g, w in result], vain


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, rounds, hands, lost = [int(x) for x in data[at:at + 4]]
        c = float(data[at + 4])
        at += 5
        kids = [int(x) for x in data[at:at + n]]
        prior = [float(x) for x in data[at + n:at + 2 * n]]
        value = [float(x) for x in data[at + 2 * n:at + 3 * n]]
        at += 3 * n
        first, free = [], 1
        for k in kids:
            first.append(free)
            free += k
        visits, means, vain = read_ahead(first, kids, prior, value, rounds, hands, lost, c)
        print(" ".join(str(x) for x in visits))
        print(" ".join("%.6f" % x for x in means))
        print(vain)


main()
