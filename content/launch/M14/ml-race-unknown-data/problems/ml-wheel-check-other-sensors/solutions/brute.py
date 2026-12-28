import sys
import math


def in_box_units(rows):
    out = [[0.0] * len(rows[0]) for _ in rows]
    n = len(rows)
    for j in range(len(rows[0])):
        ranked = sorted(r[j] for r in rows)
        middle = (ranked[(n - 1) // 2] + ranked[n // 2]) / 2
        spread = ranked[(3 * n) // 4] - ranked[n // 4] + 1e-9
        for i, r in enumerate(rows):
            step = (r[j] - middle) / spread
            out[i][j] = step if abs(step) < 3 else 0.0
    return out


def flat_wheels(home, flat, box, away):
    d = len(home[0])
    home = in_box_units(home)
    w, w0 = [0.0] * d, 0.0
    for _ in range(400):
        pull, pull0 = [0.0] * d, 0.0
        for r, y in zip(home, flat):
            s = w0 + sum(a * b for a, b in zip(w, r))
            gap = y - 1 / (1 + math.exp(-max(-30.0, min(30.0, s))))
            pull0 += gap
            for j in range(d):
                pull[j] += gap * r[j]
        w0 += 2.0 * pull0 / len(home)
        w = [a + 2.0 * p / len(home) for a, p in zip(w, pull)]
    out = [0] * len(away)
    for b in sorted(set(box)):
        mine = [i for i in range(len(away)) if box[i] == b]
        for i, r in zip(mine, in_box_units([away[i] for i in mine])):
            out[i] = int(w0 + sum(x * y for x, y in zip(w, r)) > 0)
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, q, d, g = (int(x) for x in data[at + 2:at + 6])
        at += 6
        home, flat, box, away = [], [], [], []
        for _ in range(n):
            home.append([float(x) for x in data[at + 1:at + 1 + d]])
            flat.append(int(data[at + 1 + d]))
            at += d + 2
        for _ in range(q):
            box.append(int(data[at]))
            away.append([float(x) for x in data[at + 1:at + 1 + d]])
            at += d + 1
        print(*flat_wheels(home, flat, box, away))


main()
