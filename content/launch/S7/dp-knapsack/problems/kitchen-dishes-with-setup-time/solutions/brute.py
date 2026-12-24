import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, M = data[0], data[1]
    best = [0] * (M + 1)
    for i in range(n):
        s, t, p = data[2 + 3 * i: 5 + 3 * i]
        new = best[:]
        for time in range(M + 1):
            plates = 1
            while s + plates * t <= time:
                value = best[time - s - plates * t] + plates * p
                if value > new[time]:
                    new[time] = value
                plates += 1
        best = new
    print(best[M])


main()
