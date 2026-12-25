import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    e = 3 + 3 * m
    adj = [[] for _ in range(n + 1)]
    for at in range(3, e, 3):
        u, v, w = data[at:at + 3]
        adj[u].append((v, w))
        adj[v].append((u, w))
    values = [0] + sorted(data[5:e:3])

    def group(a, s):
        seen = {a}
        todo = [a]
        while todo:
            x = todo.pop()
            for y, w in adj[x]:
                if w <= s and y not in seen:
                    seen.add(y)
                    todo.append(y)
        return seen

    def possible(a, b, s):
        first = group(a, s)
        if b in first:
            return True
        second = group(b, s)
        return any(y in second for x in first for y, _ in adj[x])

    for at in range(e, len(data), 2):
        a, b = data[at], data[at + 1]
        if not possible(a, b, values[-1]):
            print(-1)
            continue
        lo, hi = 0, len(values) - 1
        while lo < hi:
            mid = (lo + hi) // 2
            if possible(a, b, values[mid]):
                hi = mid
            else:
                lo = mid + 1
        print(values[lo])


main()
