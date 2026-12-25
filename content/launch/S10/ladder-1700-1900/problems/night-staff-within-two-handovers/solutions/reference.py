import sys


def cheapest_staff(n, nxt, cost):
    # nxt[i] and cost[i] belong to tower i (index 0 is unused).
    far = 1 << 60
    waiting = [0] * (n + 1)
    for i in range(1, n + 1):
        waiting[nxt[i]] += 1
    own = [[c, 0, 0] for c in cost]
    ready = [i for i in range(1, n + 1) if not waiting[i]]
    for u in ready:
        p = nxt[u]
        a, b, c = own[u]
        own[p][0] += min(a, b)
        own[p][1] += min(a, c)
        own[p][2] += a  # viz: up
        waiting[p] -= 1
        if not waiting[p]:
            ready.append(p)
    total = 0
    for start in range(1, n + 1):
        if not waiting[start]:
            continue
        loop = []
        x = start
        while waiting[x]:
            waiting[x] = 0
            loop.append(x)
            x = nxt[x]
        first = own[loop[0]]
        best = first[0] if len(loop) == 1 else far
        if len(loop) > 1:
            for s in range(3):
                a, b, c = own[loop[-1]]
                b = b if s == 0 else far
                c = c if s == 1 else far
                for i in range(len(loop) - 2, 0, -1):
                    x0, x1, x2 = own[loop[i]]
                    a, b, c = x0 + min(a, b, c), x1 + a, x2 + b
                tail = min(a, b, c) if s == 0 else (a if s == 1 else b)
                best = min(best, first[s] + tail)
        total += best
    return total


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    print(cheapest_staff(n, [0] + d[1:1 + n], [0] + d[1 + n:1 + 2 * n]))


main()
