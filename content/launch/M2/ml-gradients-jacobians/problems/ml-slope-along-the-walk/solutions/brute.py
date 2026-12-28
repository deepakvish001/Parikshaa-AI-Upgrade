import sys


def walk_slopes(grads, walks):
    along, steepest = [], []
    for g, w in zip(grads, walks):
        length = math.sqrt(sum(v * v for v in w))
        rise = 0.0
        if length > 0:
            for a, b in zip(g, w):
                rise += a * (b / length)
        along.append(rise)
        steepest.append(math.sqrt(sum(v * v for v in g)))
    return along, steepest


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        both = []
        for _ in range(2):
            both.append([[float(v) for v in data[at + i * d:at + i * d + d]] for i in range(n)])
            at += n * d
        for a, s in zip(*walk_slopes(both[0], both[1])):
            print("%.6f %.6f" % (a, s))


import math
main()
