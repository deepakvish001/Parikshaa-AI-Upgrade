import sys


def possible(n, lines):
    near = [[] for _ in range(n + 1)]
    for u, v, t in lines:
        near[u].append((v, t))
        near[v].append((u, t))
    form = {}
    for start in range(1, n + 1):
        if start in form:
            continue
        form[start] = (1, 0)
        group = [start]
        for u in group:
            a, b = form[u]
            for v, t in near[u]:
                if v not in form:
                    form[v] = (-a, t - b)
                    group.append(v)
        fixed = None
        for u in group:
            a, b = form[u]
            for v, t in near[u]:
                c, d = form[v]
                if a + c == 0:
                    if b + d != t:
                        return False
                else:
                    top = t - b - d
                    if top % 2:
                        return False
                    z = top // (a + c)
                    if fixed is not None and z != fixed:
                        return False
                    fixed = z
        low, high = 0, 10**18
        for u in group:
            a, b = form[u]
            if a == 1:
                low = max(low, -b)
            else:
                high = min(high, b)
        if low > high or (fixed is not None and not low <= fixed <= high):
            return False
    return True


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, m = data[0], data[1]
    lines = [data[2 + 3 * i:5 + 3 * i] for i in range(m)]
    for i in range(1, m + 1):
        if not possible(n, lines[:i]):
            print(i)
            return
    print(0)


main()
