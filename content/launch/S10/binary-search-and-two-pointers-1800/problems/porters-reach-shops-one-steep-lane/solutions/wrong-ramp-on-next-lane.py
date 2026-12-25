import sys


def least_stamina(n, p, a, b, lanes):
    def delivered(x):
        root = list(range(n))
        for u, v, s in lanes:
            if s <= x:
                u -= 1
                v -= 1
                while root[u] != u:
                    root[u] = root[root[u]]
                    u = root[u]
                while root[v] != v:
                    root[v] = root[root[v]]
                    v = root[v]
                if u != v:
                    root[u] = v
        porters = [0] * n
        wanted = [0] * n
        top = [0] * n
        for i in range(n):
            r = i
            while root[r] != r:
                root[r] = root[root[r]]
                r = root[r]
            top[i] = r
            porters[r] += a[i]
            wanted[r] += b[i]
        each = [q if q < w else w for q, w in zip(porters, wanted)]
        gain = 0
        closed = sorted((l for l in lanes if l[2] > x), key=lambda l: l[2])[:1]
        for u, v, s in closed:
            g, h = top[u - 1], top[v - 1]
            if g != h:
                q = porters[g] + porters[h]
                w = wanted[g] + wanted[h]
                more = (q if q < w else w) - each[g] - each[h]
                if more > gain:
                    gain = more
        return sum(each) + gain  # viz: count

    values = [0] + sorted({s for _, _, s in lanes})
    low, high = 0, len(values)
    while low < high:
        mid = (low + high) // 2
        if delivered(values[mid]) >= p:
            high = mid
        else:
            low = mid + 1
    return values[low] if low < len(values) else -1


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m, p = data[:3]
    a = data[3:3 + n]
    b = data[3 + n:3 + 2 * n]
    start = 3 + 2 * n
    lanes = list(zip(data[start::3], data[start + 1::3], data[start + 2::3]))
    print(least_stamina(n, p, a, b, lanes))


main()
