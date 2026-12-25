import sys


def wet_days(g):
    days = 0
    for j in range(len(g[0])):
        everywhere = True
        for i in range(len(g)):
            if g[i][j] == 0:  # viz: cell
                everywhere = False
        if everywhere:
            days += 1
    return days


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, c = data[0], data[1]
    g = [data[2 + i * c:2 + (i + 1) * c] for i in range(r)]
    print(wet_days(g))


main()
