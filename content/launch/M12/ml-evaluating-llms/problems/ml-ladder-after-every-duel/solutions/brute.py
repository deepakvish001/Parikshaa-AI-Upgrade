import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, start, step, seat = (int(x) for x in data[at:at + 5])
        at += 5
        now = [float(start)] * n
        for _ in range(m):
            first, second, result = int(data[at]), int(data[at + 1]), int(data[at + 2])
            at += 3
            took = {first: {0: 0.5, 1: 1.0, 2: 0.0}[result], second: {0: 0.5, 1: 0.0, 2: 1.0}[result]}
            up = math.exp(math.log(10) * (now[first] + seat) / 400 - math.log(10) * now[second] / 400)
            hoped = {first: up / (1 + up), second: 1 / (1 + up)}
            now = [now[i] + step * (took[i] - hoped[i]) if i in took else now[i] for i in range(n)]
        print(" ".join("%.6f" % x for x in now))


main()
