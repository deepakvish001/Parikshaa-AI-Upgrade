import sys


def main():
    d = sys.stdin.read().split()
    n = int(d[0])
    e = [(int(d[i]), int(d[i + 1]), int(d[i + 2])) for i in range(1, len(d), 3)]
    near = [[] for _ in range(n + 1)]
    for a, b, w in e:
        near[a].append((b, w))
        near[b].append((a, w))
    par = [0] * (n + 1)
    up = [0] * (n + 1)
    order = [1]
    for x in order:
        for y, w in near[x]:
            if y != par[x]:
                par[y] = x
                up[y] = w
                order.append(y)
    out = []
    for a, b, strength in e:
        free = [0] * (n + 1)
        top = [0] * (n + 1)
        for x in reversed(order[1:]):
            p = par[x]
            used = x == a or x == b
            full = free[x] + (0 if used else top[x])
            free[p] += full
            if not used and p != a and p != b:
                top[p] = max(top[p], up[x] + free[x] - full)
        out.append(strength + free[1] + (0 if 1 in (a, b) else top[1]))
    print(*out)


main()
