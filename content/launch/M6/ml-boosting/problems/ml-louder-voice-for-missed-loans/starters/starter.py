import sys
import numpy as np


def loud_rounds(y, answers):
    pass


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
