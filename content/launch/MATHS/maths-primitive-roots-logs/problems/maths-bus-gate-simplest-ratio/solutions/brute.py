import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        a, b, c, d = [int(v) for v in data[4 * i + 1:4 * i + 5]]
        q = 1
        while True:
            p = (a * q + b - 1) // b
            if p * d < c * q:
                break
            q += 1
        lp, lq, rp, rq, moves = 0, 1, 1, 0, 0
        while (lp + rp, lq + rq) != (p, q):
            mp, mq = lp + rp, lq + rq
            if p * mq < mp * q:
                rp, rq = mp, mq
            else:
                lp, lq = mp, mq
            moves += 1
        print(p, q, moves)


main()
