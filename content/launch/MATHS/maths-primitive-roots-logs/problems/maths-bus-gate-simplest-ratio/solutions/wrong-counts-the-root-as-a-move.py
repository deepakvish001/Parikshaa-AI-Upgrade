import sys


def gate_ratio(a, b, c, d):
    # Return [p, q, moves] for the simplest fraction in [a/b, c/d).
    lp, lq, rp, rq, moves = 0, 1, 1, 0, 0
    while True:
        mp, mq = lp + rp, lq + rq
        if mp * b < a * mq:
            k = (a * lq - lp * b - 1) // (rp * b - a * rq)
            lp, lq = lp + k * rp, lq + k * rq
        elif mp * d >= c * mq:
            k = (rp * d - c * rq) // (c * lq - lp * d)
            rp, rq = rp + k * lp, rq + k * lq
        else:
            break
        moves += k
    res = [mp, mq, moves + 1]  # viz: done
    return res


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        print(*gate_ratio(*[int(v) for v in data[4 * i + 1:4 * i + 5]]))


main()
