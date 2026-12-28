import sys
import math


def refit(weight, part, floor):
    out = []
    for c in (0, 1):
        mine = [p if c else 1 - p for p in part]
        size = math.fsum(mine)
        mean = math.fsum(p * x for p, x in zip(mine, weight)) / size
        var = math.fsum(p * (x - mean) ** 2 for p, x in zip(mine, weight)) / size
        out.append((size / len(weight), mean, max(var, floor)))
    return out


def log_part(fit, x):
    share, mean, var = fit
    return math.log(share) - (x - mean) ** 2 / (2 * var) - math.log(2 * math.pi * var) / 2


def fit_two_kinds(weight, tag, rounds, floor):
    sure = [(x, k) for x, k in zip(weight, tag) if k >= 0]
    fit = refit([x for x, _ in sure], [k for _, k in sure], floor)
    for _ in range(rounds):
        part = []
        for x, k in zip(weight, tag):
            if k >= 0:
                part.append(float(k))
            else:
                gap = log_part(fit[0], x) - log_part(fit[1], x)
                part.append(0.0 if gap > 700 else 1 / (1 + math.exp(gap)))
        fit = refit(weight, part, floor)
    score = []
    for x, k in zip(weight, tag):
        one, two = log_part(fit[0], x), log_part(fit[1], x)
        if k >= 0:
            score.append(two if k else one)
        else:
            top = max(one, two)
            score.append(top + math.log(math.exp(one - top) + math.exp(two - top)))
    return fit[1][0], fit[0][1], fit[0][2], fit[1][1], fit[1][2], math.fsum(score)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, rounds, floor = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        weight = [float(x) for x in data[at:at + n]]
        at += n
        tag = [int(x) for x in data[at:at + n]]
        at += n
        print("%.6f %.6f %.6f %.6f %.6f %.6f" % fit_two_kinds(weight, tag, rounds, floor))


main()
