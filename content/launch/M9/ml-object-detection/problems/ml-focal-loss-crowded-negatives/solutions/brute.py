import sys
import math


def sigmoid(z):
    if z >= 0:
        return 1.0 / (1.0 + math.exp(-z))
    e = math.exp(z)
    return e / (1.0 + e)


def minus_log_sigmoid(z):
    if z >= 0:
        return math.log1p(math.exp(-z))
    return -z + math.log1p(math.exp(z))


def report(logits, targets, alpha, gamma, easy):
    cars = 0
    f_all = f_easy = p_all = p_easy = 0.0
    for row, marks in zip(logits, targets):
        for z, y in zip(row, marks):
            if y == -1:
                continue
            if y == 1:
                cars += 1
                plain = minus_log_sigmoid(z)
                focal = alpha * sigmoid(-z) ** gamma * plain
            else:
                plain = minus_log_sigmoid(-z)
                focal = (1 - alpha) * sigmoid(z) ** gamma * plain
                if sigmoid(z) < easy:
                    f_easy += focal
                    p_easy += plain
            f_all += focal
            p_all += plain
    return f_all / max(cars, 1), f_easy / f_all if f_all >= 1e-12 else 0.0, p_easy / p_all if p_all >= 1e-12 else 0.0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        a, c = int(data[at]), int(data[at + 1])
        alpha, gamma, easy = (float(v) for v in data[at + 2:at + 5])
        at += 5
        logits = [[float(v) for v in data[at + i * c:at + (i + 1) * c]] for i in range(a)]
        at += a * c
        targets = [[int(v) for v in data[at + i * c:at + (i + 1) * c]] for i in range(a)]
        at += a * c
        print("%.6f %.6f %.6f" % report(logits, targets, alpha, gamma, easy))


main()
