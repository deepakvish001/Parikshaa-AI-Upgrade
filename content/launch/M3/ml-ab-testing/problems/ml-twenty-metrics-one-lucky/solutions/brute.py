import sys
from fractions import Fraction


def rule_h(p, order, a):
    wins = []
    for i, who in enumerate(order):
        if p[who] > a / (len(p) - i):
            break
        wins.append(who)
    return wins


def rule_f(p, order, a):
    last = 0
    for place, who in enumerate(order, 1):
        if p[who] <= place * a / len(p):
            last = place
    return order[:last]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m = int(data[at])
        p = [Fraction(x) for x in data[at + 1:at + 1 + m]]
        at += 1 + m
        order = sorted(range(m), key=lambda i: p[i])
        for rule, levels in ((rule_h, {x * k for x in p for k in range(1, m + 1)}),
                             (rule_f, {x * m / k for x in p for k in range(1, m + 1)})):
            fair = [Fraction(1)] * m
            for a in sorted((a for a in levels if a <= 1), reverse=True):
                for who in rule(p, order, a):
                    fair[who] = a
            print(" ".join("%.9f" % float(x) for x in fair))


main()
