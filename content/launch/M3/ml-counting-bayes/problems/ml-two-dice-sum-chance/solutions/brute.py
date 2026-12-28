import sys


def reach_chance(a, b, s):
    good = 0
    for x in range(1, a + 1):
        need = max(1, s - x)
        if need <= b:
            good += b - need + 1
    return good / (a * b)


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        a, b, s = (int(v) for v in data[1 + 3 * i:4 + 3 * i])
        print("%.6f" % reach_chance(a, b, s))


main()
