import sys


def final_table(home, hs, away, away_score):
    # Return a list of (name, points, difference) in table order.
    points, diff = {}, {}
    for a, x, b, y in zip(home, hs, away, away_score):
        for name, mine, other in ((a, x, y), (b, y, x)):
            won = 3 if mine > other else (1 if mine == other else 0)
            points[name] = points.get(name, 0) + won  # viz: add
            diff[name] = diff.get(name, 0) + mine - other
        order = sorted(points, key=lambda t: (-points[t], -diff[t], t))
    order = sorted(points, key=lambda t: (-points[t], -diff[t], t))
    return [(t, points[t], diff[t]) for t in order]


def main():
    data = sys.stdin.read().split()
    home = data[1::4]
    hs = [int(v) for v in data[2::4]]
    away = data[3::4]
    away_score = [int(v) for v in data[4::4]]
    for row in final_table(home, hs, away, away_score):
        print(*row)


main()
