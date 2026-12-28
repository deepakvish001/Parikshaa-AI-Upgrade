import sys
import math


def loud_rounds(y, answers):
    n = len(y)
    weight = [1.0 / n] * n
    score = [0.0] * n
    voices = []
    for row in answers:
        e = 0.0
        for i in range(n):
            if row[i] != y[i]:
                e += weight[i]
        if e < 0.000001:
            e = 0.000001
        if e > 0.999999:
            e = 0.999999
        a = (math.log(1 - e) - math.log(e)) / 2
        voices.append(a)
        total = 0.0
        for i in range(n):
            if row[i] == y[i]:
                weight[i] /= math.exp(a)
            else:
                weight[i] *= math.exp(a)
            total += weight[i]
            score[i] += a if row[i] == 1 else -a
        weight = [w / total for w in weight]
    return voices, weight, [1 if s >= -0.000000001 else -1 for s in score]


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        n, rules = data[at], data[at + 1]
        at += 2
        y = data[at:at + n]
        at += n
        answers = []
        for _ in range(rules):
            answers.append(data[at:at + n])
            at += n
        voices, weight, final = loud_rounds(y, answers)
        print(" ".join("%.9f" % v for v in voices))
        print(" ".join("%.9f" % (w * n) for w in weight))
        print(" ".join(str(f) for f in final))


main()
