import sys
import math
from itertools import permutations


def softmax(z):
    top = max(z)
    e = [math.exp(v - top) for v in z]
    return [v / sum(e) for v in e]


def neg_log(z, c):
    top = max(z)
    return top - z[c] + math.log(sum(math.exp(v - top) for v in z))


def l1(u, v):
    return sum(abs(x - y) for x, y in zip(u, v))


def giou(u, v):
    side, wide = [], []
    for i in (0, 1):
        ends = [(q[i] - q[i + 2] / 2, q[i] + q[i + 2] / 2) for q in (u, v)]
        side.append(max(0.0, min(ends[0][1], ends[1][1]) - max(ends[0][0], ends[1][0])))
        wide.append(max(ends[0][1], ends[1][1]) - min(ends[0][0], ends[1][0]))
    shared = side[0] * side[1]
    both = u[2] * u[3] + v[2] * v[3] - shared
    around = wide[0] * wide[1]
    return shared / both - (around - both) / around


def show(row):
    print(*["%.8f" % v for v in row])


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        K, S, Q, C = (int(next(data)) for _ in range(4))
        a, b, g, v0 = (float(next(data)) for _ in range(4))
        objects = []
        for _ in range(S):
            objects.append([(int(next(data)), [float(next(data)) for _ in range(4)]) for _ in range(int(next(data)))])
        D = max(1, sum(len(o) for o in objects))
        loss = sq_scores = sq_boxes = 0.0
        before = None
        for _ in range(K):
            guesses = [[([float(next(data)) for _ in range(C + 1)], [float(next(data)) for _ in range(4)]) for _ in range(Q)] for _ in range(S)]
            chosen = []
            top = low = box_sum = giou_sum = 0.0
            rows = []
            by_box = [0.0] * 4
            for guess, truth in zip(guesses, objects):
                price = [[-a * softmax(z)[c] + b * l1(q, r) - g * giou(q, r) for c, r in truth] for z, q in guess]
                best = min(permutations(range(Q), len(truth)), key=lambda way: sum(price[i][j] for j, i in enumerate(way)))
                chosen.append(best)
                for i, (z, q) in enumerate(guess):
                    goal, v = (truth[best.index(i)][0], 1.0) if i in best else (C, v0)
                    top += v * neg_log(z, goal)
                    low += v
                    rows.append([v * (x - (c == goal)) for c, x in enumerate(softmax(z))])
                for j, i in enumerate(best):
                    q, r = guess[i][1], truth[j][1]
                    box_sum += l1(q, r)
                    giou_sum += 1 - giou(q, r)
                    for e in range(4):
                        h = 1e-6
                        up, down = q[:], q[:]
                        up[e] += h
                        down[e] -= h
                        slope = (b * (l1(up, r) - l1(down, r)) - g * (giou(up, r) - giou(down, r))) / (2 * h * D)
                        by_box[e] += slope
                        sq_boxes += slope * slope
            for way in chosen:
                print(*(way if way else "-"))
            moved = 0 if before is None else sum(x != y for u, v in zip(before, chosen) for x, y in zip(u, v))
            before = chosen
            print("%d %.8f %.8f %.8f" % (moved, top / low, box_sum / D, giou_sum / D))
            show([a * sum(r[c] for r in rows) / low for c in range(C + 1)])
            show(by_box)
            sq_scores += sum((a * v / low) ** 2 for r in rows for v in r)
            loss += a * top / low + (b * box_sum + g * giou_sum) / D
        show([loss, math.sqrt(sq_scores), math.sqrt(sq_boxes)])


main()
