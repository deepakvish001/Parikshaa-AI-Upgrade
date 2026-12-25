import sys


def best_blasts(n, up, coal, dust):
    # up, coal and dust are indexed 1..n (up[1] = 0). Return the largest total coal.
    waiting = [None] * (n + 1)  # waiting[p]: the added lists of p's children seen so far
    here = []
    for v in range(n, 0, -1):
        # here[-1 - d]: best total below v when every chosen chamber is at least d + 1 steps lower than v
        here = waiting[v] or []
        waiting[v] = None
        skip = here[-1] if here else 0
        far = here[-1 - dust[v]] if dust[v] < len(here) else 0
        here.append(max(coal[v] + far, skip))  # viz: add
        other = waiting[up[v]]
        if other is None:
            waiting[up[v]] = here
        else:
            size = min(len(other), len(here))
            other = other[len(other) - size:]
            small = here[len(here) - size:]
            for d in range(1, len(small) + 1):
                other[-d] += small[-d]
            waiting[up[v]] = other
    return here[-1]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    up = [0, 0] + data[1:n]
    coal = [0] + data[n:2 * n]
    dust = [0] + data[2 * n:3 * n]
    print(best_blasts(n, up, coal, dust))


main()
