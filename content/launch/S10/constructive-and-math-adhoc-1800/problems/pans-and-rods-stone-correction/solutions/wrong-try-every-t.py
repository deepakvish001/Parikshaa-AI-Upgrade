import sys


def fix_pans(n, d, u, v):
    # Rod j joins u[j] and v[j]. Pans are 1..n, d[0] belongs to pan 1.
    # Return [work, x1, ..., xn], or [-1].
    rods = [None] * (n + 1)
    for i in range(n + 1):
        rods[i] = []
    for j in range(n):
        rods[u[j]].append(j)
        rods[v[j]].append(j)
    need = [0] + d
    degree = [0] * (n + 1)
    stack = []
    for i in range(1, n + 1):
        degree[i] = len(rods[i])
        if degree[i] == 1:
            stack.append(i)
    x = [0] * n
    used = [False] * n
    while stack:
        pan = stack.pop()
        for j in rods[pan]:
            if not used[j]:
                used[j] = True
                other = u[j] + v[j] - pan
                x[j] = need[pan]  # viz: leaf
                need[other] -= need[pan]
                degree[pan] = 0
                degree[other] -= 1
                if degree[other] == 1:
                    stack.append(other)
    pan = 1
    while degree[pan] < 2:
        pan += 1
    cycle, order = [], []
    while pan is not None:
        nxt = None
        for j in rods[pan]:
            if not used[j]:
                used[j] = True
                cycle.append(pan)
                order.append(j)
                nxt = u[j] + v[j] - pan
                break
        pan = nxt
    size = len(order)
    base = [0] * size
    for i in range(1, size):
        base[i] = need[cycle[i]] - base[i - 1]
    if size % 2 == 1:
        twice = need[cycle[0]] - base[size - 1]
        if twice % 2:
            return [-1]
        t = twice // 2
    else:
        if base[size - 1] != need[cycle[0]]:
            return [-1]
        wish = [0] * size
        for i in range(size):
            wish[i] = -base[i] if i % 2 == 0 else base[i]
        wish.sort()
        best = None
        for guess in range(wish[0], wish[-1] + 1):
            cost = 0
            for value in wish:
                cost += abs(guess - value)
            if best is None or cost < best:
                best, t = cost, guess
    for i in range(size):
        x[order[i]] = base[i] + t if i % 2 == 0 else base[i] - t  # viz: ring
    work = 0
    for value in x:
        work += abs(value)
    return [work] + x


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    d = data[1:n + 1]
    u = data[n + 1::2]
    v = data[n + 2::2]
    print(*fix_pans(n, d, u, v))


main()
