import sys


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    for i in range(t):
        a, r, goal = (int(x) for x in data[1 + 3 * i:4 + 3 * i])
        term, total, day = a, a, 1
        while total < goal:
            term *= r
            total += term
            day += 1
        print(day)


main()
