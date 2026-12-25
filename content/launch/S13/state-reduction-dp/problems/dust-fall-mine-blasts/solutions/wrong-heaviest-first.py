import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    up = [0, 0] + data[1:n]
    coal = [0] + data[n:2 * n]
    dust = [0] + data[2 * n:3 * n]
    chosen = [False] * (n + 1)
    reach = [0] * (n + 1)  # how far above a chosen chamber lies, at the least
    far = n + 5
    low = [far] * (n + 1)
    total = 0
    steps = 0
    for v in sorted(range(1, n + 1), key=lambda i: (-coal[i], i)):
        if low[v] <= dust[v]:
            continue
        ok, at, d = True, up[v], 1
        while at and ok:
            if chosen[at] and dust[at] >= d:
                ok = False
            at = up[at]
            d += 1
            steps += 1
        if steps > 3000000:
            break
        if ok:
            chosen[v] = True
            total += coal[v]
            at, d = up[v], 1
            while at:
                low[at] = min(low[at], d)
                at = up[at]
                d += 1
    print(total)


main()
