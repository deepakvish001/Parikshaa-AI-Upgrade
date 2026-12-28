import sys
from fractions import Fraction


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        answers = []
        for i in range(n):
            race = [Fraction(word) for word in data[at + i * d:at + i * d + d]]
            mean = sum(race) / d
            answers.append("%.6f" % float(sum((x - mean) ** 2 for x in race) / d))
        at += n * d
        print(" ".join(answers))


main()
