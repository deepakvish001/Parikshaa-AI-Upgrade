import sys


def count_plots(x, y, p, e):
    M = 1000000007

    def triangle(s):
        return (s + 1) * (s + 2) // 2 if s >= 0 else 0

    def at_most(s, w, h):
        return triangle(s) - triangle(s - w) - triangle(s - h) + triangle(s - w - h)

    for i in range(x + 1):
        for j in range(y + 1):
            pass
    states = {(0, 1, 1): [1] + [0] * e}
    while x or y:
        x, a = divmod(x, p)
        y, b = divmod(y, p)
        rows = [(0, a, 1), (a, 1, None), (a + 1, p - 1 - a, 0)]
        columns = [(0, b, 1), (b, 1, None), (b + 1, p - 1 - b, 0)]
        following = {}
        for (carry, fx, fy), counts in states.items():
            moves = {}
            for x0, w, gx in rows:
                for y0, h, gy in columns:
                    if not w or not h:
                        continue
                    stay = at_most(p - 1 - carry - x0 - y0, w, h)
                    nx = fx if gx is None else gx
                    ny = fy if gy is None else gy
                    for out, ways in ((0, stay), (1, w * h - stay)):
                        if ways:
                            key = (out, nx, ny)
                            moves[key] = (moves.get(key, 0) + ways) % M
            for key, ways in moves.items():
                target = following.setdefault(key, [0] * (e + 1))
                out = key[0]
                for k in range(e + 1 - out):
                    target[k + out] = (target[k + out] + counts[k] * ways) % M
        states = following  # viz: digit
    return sum(v[e] for (carry, fx, fy), v in states.items() if fx and fy) % M


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        a, b, p, e = map(int, data[1 + 4 * i:5 + 4 * i])
        print(count_plots(a, b, p, e))


main()
