import sys


def heaviest_loads(n, roads, questions):
    total = 2 * n
    group = list(range(total))
    above = list(range(total))
    size = [1] * total
    limit = [0] * total

    def find(x):
        while group[x] != x:
            group[x] = group[group[x]]
            x = group[x]
        return x

    new = n
    for u, v, w in sorted(roads, key=lambda r: -r[2]):
        a, b = find(u - 1), find(v - 1)
        if a != b:
            group[a] = group[b] = above[a] = above[b] = new  # viz: merge
            size[new] = size[a] + size[b]
            limit[new] = w
            new += 1
    jumps = [above]
    for _ in range(15):
        last = jumps[-1]
        jumps.append([last[x] for x in last])
    answers = []
    for s, k in questions:
        x = s - 1
        for step in reversed(jumps):
            if size[step[x]] < k:
                x = step[x]
        answers.append(limit[above[x]] if above[x] != x else -1)
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    roads = [data[3 + 3 * i:6 + 3 * i] for i in range(m)]
    at = 3 + 3 * m
    questions = [(data[at + 2 * i], data[at + 2 * i + 1]) for i in range(q)]
    print(*heaviest_loads(n, roads, questions), sep="\n")


main()
