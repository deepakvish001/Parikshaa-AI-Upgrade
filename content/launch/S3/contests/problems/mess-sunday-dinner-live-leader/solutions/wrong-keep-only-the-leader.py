import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d, q = data[:3]
    vote = [0] * (n + 1)
    count = [0] * (d + 1)
    best = 0
    for i in range(q):
        student, wanted = data[3 + 2 * i], data[4 + 2 * i]
        old = vote[student]
        if old != wanted:
            if old:
                count[old] -= 1
                if best == old and count[old] == 0:
                    best = 0
            if wanted:
                count[wanted] += 1
                if count[wanted] > count[best]:
                    best = wanted
            vote[student] = wanted
        print(best)


main()
