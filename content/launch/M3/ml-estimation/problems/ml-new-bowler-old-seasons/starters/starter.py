import sys
import numpy as np


def bowler_forecast(a, b, wickets, balls, m, k):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        a, b = float(data[at]), float(data[at + 1])
        wickets, balls, m, k = (int(x) for x in data[at + 2:at + 6])
        at += 6
        print("%.8f %.8f %.8f %.8f" % bowler_forecast(a, b, wickets, balls, m, k))


main()
