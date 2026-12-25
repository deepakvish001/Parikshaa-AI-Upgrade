import sys


def camp_paths(n, e):
    # e[i] is the board of tent i+1. Return a list of (tent, tent) pairs, or None.
    top = max(e)
    mid = (top + 1) // 2
    if top >= n:
        return None
    with_number = [[] for _ in range(top + 1)]
    for tent, number in enumerate(e, 1):
        with_number[number].append(tent)
    for v in range(top + 1):
        have = len(with_number[v])
        if v < mid and have and top % 2:
            return None
        if v == mid and have != 1 + top % 2:
            return None
        if v > mid and have < 2:
            return None
    path = []
    for i in range(top + 1):
        path.append(with_number[max(i, top - i)].pop())  # viz: path
    edges = [(path[i], path[i + 1]) for i in range(top)]
    for v in range(mid + 1, top + 1):
        for tent in with_number[v]:
            edges.append((path[v - 1], tent))  # viz: hang
    for v in range(mid):
        for tent in with_number[v]:
            edges.append((path[mid], tent))
    return edges


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    e = [int(x) for x in data[1:]]
    edges = camp_paths(n, e)
    if edges is None:
        print("NO")
    else:
        print("YES")
        for a, b in edges:
            print(a, b)


main()
