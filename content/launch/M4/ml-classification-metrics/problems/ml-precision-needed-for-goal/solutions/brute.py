import sys
from fractions import Fraction


def score(p, r, b):
    return (1 + b * b) * p * r / (b * b * p + r)


def precision_needed(recall, beta, target):
    answers = []
    for r, b, t in zip(recall, beta, target):
        exact_r, exact_b, exact_t = (Fraction("%.3f" % v) for v in (r, b, t))
        if exact_r == 0 or score(Fraction(1), exact_r, exact_b) < exact_t:
            answers.append(-1.0)
            continue
        low, high = 0.0, 1.0
        for _ in range(60):
            mid = (low + high) / 2
            if score(mid, r, b) < t:
                low = mid
            else:
                high = mid
        answers.append(high)
    return answers


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        rows = [float(x) for x in data[at:at + 3 * n]]
        at += 3 * n
        for p in precision_needed(rows[0::3], rows[1::3], rows[2::3]):
            print("%.6f" % p)


main()
