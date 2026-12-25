import sys


def check_notes(h, notes):
    n = len(h)
    parent = list(range(n + 1))
    diff = [0] * (n + 1)
    low = [0] * (n + 1)
    high = [0] + list(h)
    size = [1] * (n + 1)

    def find(v):
        path = []
        while parent[v] != v:
            path.append(v)
            v = parent[v]
        total = 0
        for u in reversed(path):
            total += diff[u]
            diff[u] = total
            parent[u] = v
        return v

    result = []
    for x, y, d in notes:
        a, b = find(x), find(y)
        px, py = diff[x], diff[y]
        answer = 0
        if a == b:
            if py - px == d:
                answer = high[a] - low[a] + 1
        else:
            shift = px + d - py
            if size[a] < size[b]:
                a, b, shift = b, a, -shift
            base = px if a == find(x) else py - d
            lo = max(-base, -base - d)
            hi = min(h[x - 1] - base, h[y - 1] - d - base)
            if lo <= hi:
                parent[b] = a
                diff[b] = shift
                size[a] += size[b]
                low[a], high[a] = lo, hi
                answer = hi - lo + 1
        result.append(answer)  # viz: note
    return result


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    h = data[2 : 2 + n]
    notes = [tuple(data[i : i + 3]) for i in range(2 + n, len(data), 3)]
    print(*check_notes(h, notes), sep="\n")


main()
