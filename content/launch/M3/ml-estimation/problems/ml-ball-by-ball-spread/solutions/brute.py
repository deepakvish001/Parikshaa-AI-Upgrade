import sys
from collections import Counter
from fractions import Fraction


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, q = int(data[at]), int(data[at + 1])
        at += 2
        books = [Counter() for _ in range(k + 1)]
        for _ in range(q):
            word, i, extra = data[at], int(data[at + 1]), 0
            if word == "add":
                extra = int(data[at + 2])
                for x in data[at + 3:at + 3 + extra]:
                    books[i][Fraction(x)] += 1
                at += 3 + extra
            elif word == "join":
                for x, times in books[int(data[at + 2])].items():
                    books[i][x] += times
                at += 3
            else:
                at += 2
                n = sum(books[i].values())
                if n == 0:
                    print("0 0.00000000 0.00000000")
                    continue
                mean = sum(x * times for x, times in books[i].items()) / n
                variance = sum((x - mean) ** 2 * times for x, times in books[i].items()) / n
                print("%d %.8f %.8f" % (n, float(mean), float(variance)))


main()
