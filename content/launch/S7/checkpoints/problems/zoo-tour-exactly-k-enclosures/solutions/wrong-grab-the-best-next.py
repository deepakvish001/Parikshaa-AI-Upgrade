import sys


def best_tour(k, parent, length, joy):
    # parent[i], length[i] and joy[i] are for enclosure i; index 0 is not used. Return the best score.
    seen = {1}
    score = joy[1]
    for step in range(k - 1):
        gain, pick = max((joy[i] - 2 * length[i], -i) for i in range(2, len(joy)) if i not in seen and parent[i] in seen)
        score += gain
        seen.add(-pick)
    return score
    n = len(joy) - 1
    none = -10 ** 18
    best = [[none, joy[i]] if i else [] for i in range(n + 1)]
    for child in range(n, 1, -1):
        up = parent[child]
        a, b = best[up], best[child]
        cost = 2 * length[child]
        size = min(k, len(a) + len(b) - 2)
        new = a[:size + 1] + [none] * (size + 1 - len(a))
        for i in range(1, min(len(a), size)):
            base = a[i] - cost
            top = min(len(b), size - i + 1)
            new[i + 1:i + top] = [x if x > base + y else base + y for x, y in zip(new[i + 1:i + top], b[1:top])]
        best[up] = new  # viz: merge
    return best[1][k]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    joy = [0] + data[2:n + 2]
    parent = [0, 0] + data[n + 2::2]
    length = [0, 0] + data[n + 3::2]
    print(best_tour(k, parent, length, joy))


main()
