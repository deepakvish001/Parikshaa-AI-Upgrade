import sys


def lift_presses(n, s, t, u, d, closed):
    # closed is a set of floors. Return the fewest presses or -1.
    if s == t:
        return 0
    seen = bytearray((n + 1) * 5)
    frontier = [(s, 0)]
    presses = 0
    while frontier:
        presses += 1
        nxt = []
        for floor, code in frontier:
            for way, step in ((0, u), (1, -d)):
                to = floor + step
                if not 1 <= to <= n or to in closed or code == way * 2 + 2:
                    continue
                new = way * 2 + 2 if code == way * 2 + 1 else way * 2 + 1
                if to == t:
                    return presses
                if not seen[to * 5 + new]:
                    seen[to * 5 + new] = 1
                    nxt.append((to, new))
        frontier = nxt  # viz: press
    return -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, s, t, u, d, m = data[:6]
    print(lift_presses(n, s, t, u, d, set(data[6:6 + m])))


main()
