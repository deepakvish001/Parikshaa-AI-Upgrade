import sys
import math


def log_total(values):
    top = max(values)
    return top + math.log(sum(math.exp(v - top) for v in values))


def unit(row):
    size = math.sqrt(sum(v * v for v in row))
    return [v / size for v in row]


def make_code(table, eps, rounds):
    heat = [[s / eps for s in row] for row in table]
    turned = list(zip(*heat))
    photos, centres = len(heat), len(turned)
    add_photo, add_centre = [0.0] * photos, [0.0] * centres
    for _ in range(rounds):
        add_centre = [-math.log(centres) - log_total([h + p for h, p in zip(col, add_photo)]) for col in turned]
        add_photo = [-math.log(photos) - log_total([h + c for h, c in zip(row, add_centre)]) for row in heat]
    return [[photos * math.exp(h + p + c) for h, c in zip(row, add_centre)] for row, p in zip(heat, add_photo)]


def main():
    data = sys.stdin.read().split()
    data.reverse()

    def rows(count, width):
        return [unit([float(data.pop()) for _ in range(width)]) for _ in range(count)]

    for _ in range(int(data.pop())):
        many, photos, centres, width = (int(data.pop()) for _ in range(4))
        eps, tau, rounds = float(data.pop()), float(data.pop()), int(data.pop())
        views = [rows(photos, width) for _ in range(many)]
        protos = rows(centres, width)
        scores = [[[sum(p * q for p, q in zip(z, c)) for c in protos] for z in view] for view in views]
        code = [make_code(scores[0], eps, rounds), make_code(scores[1], eps, rounds)]
        loss = 0.0
        slope = [[0.0] * width for _ in range(centres)]
        for i in range(2):
            for v in range(many):
                if v == i:
                    continue
                for b in range(photos):
                    logits = [s / tau for s in scores[v][b]]
                    total = log_total(logits)
                    for k in range(centres):
                        log_p = logits[k] - total
                        q = code[i][b][k]
                        loss -= q * log_p
                        push = (math.exp(log_p) - q) / tau
                        line = slope[k]
                        for j, value in enumerate(views[v][b]):
                            line[j] += push * value
        share = 2 * (many - 1) * photos
        print(" ".join("%.8f" % q for q in code[0][0]))
        print("%.8f" % (loss / share))
        for line in slope:
            print(" ".join("%.8f" % (g / share) for g in line))


main()
