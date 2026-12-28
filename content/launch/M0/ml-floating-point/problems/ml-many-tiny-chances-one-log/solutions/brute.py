import sys
from decimal import Decimal


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        answers = []
        for i in range(n):
            total = Decimal(0)
            for word in data[at + i * d:at + i * d + d]:
                if word != "-inf":
                    total += Decimal(word).exp()
            answers.append("%.9f" % float(total.ln()) if total > 0 else "-inf")
        at += n * d
        print(" ".join(answers))


main()
