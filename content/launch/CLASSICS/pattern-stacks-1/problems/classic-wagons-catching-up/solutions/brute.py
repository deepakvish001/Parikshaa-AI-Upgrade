import sys
from fractions import Fraction


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    pos = [int(x) for x in data[1::2]]
    speed = [int(x) for x in data[2::2]]
    answer = [None] * n
    front = list(range(n))
    while True:
        best = None
        for k in range(len(front) - 1):
            a, b = front[k], front[k + 1]
            if speed[a] > speed[b]:
                t = Fraction(pos[b] - pos[a], speed[a] - speed[b])
                if best is None or t < best:
                    best, at = t, k
        if best is None:
            break
        answer[front[at]] = best
        del front[at]
    print(" ".join("-1" if t is None else "%.6f" % float(t) for t in answer))


main()
