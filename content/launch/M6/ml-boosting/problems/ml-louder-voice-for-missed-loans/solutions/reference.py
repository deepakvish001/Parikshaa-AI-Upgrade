import sys
import numpy as np


def loud_rounds(y, answers):
    n = len(y)
    weight = np.full(n, 1.0 / n)
    agree = answers * y
    voices = np.zeros(len(answers))
    for k in range(len(answers)):
        e = weight[agree[k] < 0].sum()
        e = min(max(e, 1e-6), 1 - 1e-6)
        voices[k] = 0.5 * np.log((1 - e) / e)
        weight = weight * np.exp(-voices[k] * agree[k])
        weight = weight / weight.sum()
    score = voices @ answers
    return voices, weight, np.where(score >= -1e-9, 1, -1)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, rules = int(data[at]), int(data[at + 1])
        at += 2
        y = data[at:at + n].copy()
        at += n
        answers = data[at:at + n * rules].reshape(rules, n).copy()
        at += n * rules
        voices, weight, final = loud_rounds(y, answers)
        print(" ".join("%.9f" % v for v in voices))
        print(" ".join("%.9f" % (w * n) for w in weight))
        print(" ".join("%d" % f for f in final))


main()
