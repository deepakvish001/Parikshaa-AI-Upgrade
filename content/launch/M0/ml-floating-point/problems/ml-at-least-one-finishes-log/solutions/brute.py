import sys
from decimal import Decimal, getcontext

getcontext().prec = 400


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        some, none = Decimal(0), Decimal(1)
        for word in data[at + 1:at + 1 + n]:
            if word != "-inf":
                p = Decimal(word).exp()
                some += none * p
                none *= 1 - p
        at += 1 + n
        print("%.12e" % (float(some.ln()) + 0.0) if some > 0 else "-inf")


main()
