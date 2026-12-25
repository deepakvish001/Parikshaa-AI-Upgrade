import sys
from fractions import Fraction


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    rows = data[2:]
    total = 0
    for i in range(m):
        for j in range(i + 1, m):
            pa = Fraction(sum(1 for r in rows if r[i] == "1"), n)
            pb = Fraction(sum(1 for r in rows if r[j] == "1"), n)
            pab = Fraction(sum(1 for r in rows if r[i] == "1" and r[j] == "1"), n)
            if pab == pa * pb:
                total += 1
    print(total)


main()
