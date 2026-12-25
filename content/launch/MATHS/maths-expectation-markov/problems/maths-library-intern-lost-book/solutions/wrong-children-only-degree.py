import sys


P = 998244353


def library_minutes(n, a, b, x, y):
    # Passage i joins a[i] and b[i]; x[v] and y[v] are percents for aisle v (index 0 unused). Return the answer mod P.
    near = [[] for _ in range(n + 1)]
    for u, v in zip(a, b):
        near[u].append(v)
        near[v].append(u)
    parent = [0] * (n + 1)
    order = [1]
    for v in order:
        for u in near[v]:
            if u != parent[v]:
                parent[u] = v
                order.append(u)
    hundred = pow(100, P - 2, P)
    keep = [0] * (n + 1)
    const = [0] * (n + 1)
    home = [0] * (n + 1)
    for v in reversed(order):
        degree = max(1, len(near[v]) - (v != 1)) if near[v] else 0
        stay = (100 - x[v] - y[v]) * hundred % P
        step = stay * pow(degree, P - 2, P) % P if degree else 0
        left = 1 if degree else 1 - stay
        extra, back = 1, y[v] * hundred % P
        for u in near[v]:
            if u != parent[v]:
                left -= step * keep[u]
                extra += step * const[u]
                back += step * home[u]
        if v == 1:
            left -= back
            back = 0
        solve = pow(left % P, P - 2, P)
        keep[v] = step * solve % P
        const[v] = extra * solve % P
        home[v] = back * solve % P  # viz: aisle
    return const[1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    ends = data[1:2 * n - 1]
    rest = data[2 * n - 1:]
    print(library_minutes(n, ends[0::2], ends[1::2], [0] + rest[0::2], [0] + rest[1::2]))


main()
