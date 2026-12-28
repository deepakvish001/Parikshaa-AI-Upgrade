import sys
import math


def walk(p, q, answers, high, low):
    yes = no = 0
    score = 0.0
    for a in answers:
        if a == "1":
            yes += 1
        else:
            no += 1
        score = yes * (math.log(q) - math.log(p)) + no * (math.log(1 - q) - math.log(1 - p))
        if score >= high:
            return "new", yes + no, score
        if score <= low:
            return "old", yes + no, score
    return "open", yes + no, score


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        e, alpha, beta = int(data[at]), float(data[at + 1]), float(data[at + 2])
        at += 3
        for _ in range(e):
            print("%s %d %.9f" % walk(float(data[at]), float(data[at + 1]), data[at + 2],
                                      math.log((1 - beta) / alpha), math.log(beta / (1 - alpha))))
            at += 3


main()
