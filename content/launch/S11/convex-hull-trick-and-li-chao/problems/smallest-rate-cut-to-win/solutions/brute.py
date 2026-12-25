import sys


def main():
    d = [int(v) for v in sys.stdin.read().split()]
    n, top = d[0], d[1]
    lines = [(d[2 + 2 * i], d[3 + 2 * i]) for i in range(n)]
    cheapest = [min(f + r * h for f, r in lines) for h in range(1, top + 1)]
    out = []
    for fee, rate in lines:
        answer = -1
        for cut in range(rate + 1):
            if any(fee + (rate - cut) * h <= cheapest[h - 1] for h in range(1, top + 1)):
                answer = cut
                break
        out.append(answer)
    print(*out)


main()
