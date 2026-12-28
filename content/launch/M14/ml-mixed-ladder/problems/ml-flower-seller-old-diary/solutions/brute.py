import sys
import math


def old_days_mix(notes, sales, prices):
    answer = []
    for price in prices:
        days = []
        for i in range(len(notes)):
            points = []
            for j in range(i):
                like = math.fsum(p * q for p, q in zip(notes[i], notes[j]))
                points.append(like - price * (i - j))
            mix = [0.0] * len(sales[0])
            if points:
                top = max(points)
                raw = [math.exp(p - top) for p in points]
                whole = math.fsum(raw)
                for k in range(len(mix)):
                    mix[k] = math.fsum(r * sales[j][k] for j, r in enumerate(raw)) / whole
            days.append(mix)
        answer.append(days)
    return answer


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        got = [[float(v) for v in data[at + r * cols:at + (r + 1) * cols]] for r in range(rows)]
        at += rows * cols
        return got

    for _ in range(int(data[0])):
        n, d, c, h = (int(v) for v in data[at:at + 4])
        at += 4
        prices = table(1, h)[0]
        notes = table(n, d)
        sales = table(n, c)
        for days in old_days_mix(notes, sales, prices):
            for mix in days:
                print(" ".join("%.6f" % v for v in mix))


main()
