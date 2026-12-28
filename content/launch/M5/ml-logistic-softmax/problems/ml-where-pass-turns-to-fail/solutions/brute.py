import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        b, q = float(data[at + 2]), float(data[at + 3])
        at += 4
        w = [float(v) for v in data[at:at + d]]
        at += d
        goal = math.log(q) - math.log(1 - q)
        best = 0
        for j in range(1, d):
            if abs(w[j]) > abs(w[best]):
                best = j
        print(best)
        squares = sum(v * v for v in w)
        for _ in range(n):
            x = [float(v) for v in data[at:at + d]]
            at += d
            total = b
            for a, v in zip(w, x):
                total += a * v
            step = (goal - total) / squares
            foot = [v + step * a for a, v in zip(w, x)]
            far = math.sqrt(sum((f - v) ** 2 for f, v in zip(foot, x)))
            print("%.9f %.9f" % (far if total >= goal else -far, (goal - total) / w[best]))


main()
