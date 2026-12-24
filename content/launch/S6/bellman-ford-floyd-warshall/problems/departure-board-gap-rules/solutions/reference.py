import sys


def departure_times(n, ready, last, rules):
    # rules is a list of (type, u, v, d). Return the list of earliest minutes, or None.
    edges = []
    for kind, u, v, d in rules:
        if kind == 1:
            edges.append((u - 1, v - 1, d))
        else:
            edges.append((v - 1, u - 1, -d))
    t = list(ready)
    for _ in range(n + 1):
        changed = False
        for x, y, gap in edges:
            if t[x] + gap > t[y]:
                t[y] = t[x] + gap  # viz: push
                changed = True
                if t[y] > last[y]:
                    return None
        if not changed:
            return t if all(a <= b for a, b in zip(t, last)) else None
    return None


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    ready = data[2:2 + n]
    last = data[2 + n:2 + 2 * n]
    rules = [tuple(data[2 + 2 * n + 4 * i:6 + 2 * n + 4 * i]) for i in range(m)]
    answer = departure_times(n, ready, last, rules)
    print("NO" if answer is None else " ".join(map(str, answer)))


main()
