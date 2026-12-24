import sys
from bisect import insort


def find(parent, x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x


def after_reports(n, reports):
    # reports is a list of (u, v, c) in order. Return one answer for each report.
    kept = []
    answers = []
    for u, v, c in reports:
        insort(kept, (c, u, v))
        parent = list(range(n + 1))
        chosen, total = [], 0
        for road in kept:
            a, b = find(parent, road[1]), find(parent, road[2])
            if a != b:
                parent[a] = b
                total += road[0]
                chosen.append(road)
        kept = chosen
        answers.append(total if len(kept) == n - 1 else -1)  # viz: report
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    reports = [tuple(data[i:i + 3]) for i in range(2, 2 + 3 * q, 3)]
    print("\n".join(map(str, after_reports(n, reports))))


main()
