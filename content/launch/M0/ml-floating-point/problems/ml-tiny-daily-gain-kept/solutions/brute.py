import sys
from decimal import Decimal, getcontext

getcontext().prec = 60


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        answers = []
        for i in range(n):
            money = Decimal(1)
            for word in data[at + i * d:at + i * d + d]:
                money *= 1 + Decimal(word)
            answers.append("%.12e" % float(money - 1))
        at += n * d
        print(" ".join(answers))


main()
