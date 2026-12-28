import sys
import math


def soft_plus(v):
    return v + math.log1p(math.exp(-v)) if v > 0 else math.log1p(math.exp(v))


def hard_first_loss(z, y, focus, share):
    count = max(1, sum(y))
    total = 0.0
    slopes = []
    for v, truth in zip(z, y):
        a = share if truth == 1 else 1 - share
        if truth == 1:
            cost, wrong_log = soft_plus(-v), -soft_plus(v)
        else:
            cost, wrong_log = soft_plus(v), -soft_plus(-v)
        wrong = math.exp(wrong_log)
        right = math.exp(-cost)
        damp = 1.0 if focus == 0 else math.exp(focus * wrong_log)
        total += a * damp * cost
        steep = a * damp * wrong + a * damp * focus * right * cost
        slopes.append((-steep if truth == 1 else steep) / count)
    return total / count, slopes


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, focus, share = int(data[at]), float(data[at + 1]), float(data[at + 2])
        at += 3
        z = [float(x) for x in data[at:at + n]]
        at += n
        y = [int(x) for x in data[at:at + n]]
        at += n
        loss, slopes = hard_first_loss(z, y, focus, share)
        print("%.8f" % loss)
        print(" ".join("%.8f" % (s + 0.0) for s in slopes))


main()
