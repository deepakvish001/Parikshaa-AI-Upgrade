import sys
import itertools
import math
from fractions import Fraction


def signed_volume(A):
    n = len(A)
    total = Fraction(0)
    for order in itertools.permutations(range(n)):
        turned = sum(1 for i in range(n) for j in range(i) if order[j] > order[i])
        product = Fraction(-1 if turned % 2 else 1)
        for i in range(n):
            product *= A[i][order[i]]
            if product == 0:
                break
        total += product
    return total


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        A = [[Fraction(x) for x in data[at + i * n:at + i * n + n]] for i in range(n)]
        at += n * n
        v = signed_volume(A)
        if v == 0:
            print("0 0.000000")
        else:
            print("%d %.6f" % (1 if v > 0 else -1, math.log(abs(v))))


main()
