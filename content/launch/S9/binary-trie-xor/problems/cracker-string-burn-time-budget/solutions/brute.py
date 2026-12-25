import sys


def main():
    data = sys.stdin.read().split()
    n, limit = int(data[0]), int(data[1])
    c = [int(x) for x in data[2:2 + n]]
    t = [int(x) for x in data[2 + n:]]
    best = -1
    for i in range(n):
        colour = 0
        spent = 0
        for j in range(i, n):
            spent += t[j]
            if spent > limit:
                break
            colour ^= c[j]
            if colour > best:
                best = colour
    print(best)


main()
