import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, batch = [int(v) for v in data[at:at + 3]]
        rate, push = float(data[at + 3]), float(data[at + 4])
        warm, dice, total, k = [int(v) for v in data[at + 5:at + 9]]
        at += 9
        w = [float(v) for v in data[at:at + d]]
        at += d + 2 * k
        rows = [[float(v) for v in data[at + i * (d + 1):at + (i + 1) * (d + 1)]] for i in range(n)]
        at += n * (d + 1)
        speed, best_w, best, gathered = [0.0] * d, w[:], None, 0.0
        waiting = []
        order = list(range(n))
        for s in range(1, total + 1):
            if not waiting:
                for i in range(n - 1, 0, -1):
                    dice = dice * 48271 % 2147483647
                    j = dice % (i + 1)
                    order[i], order[j] = order[j], order[i]
                waiting = order[:]
            now, waiting = waiting[:batch], waiting[batch:]
            slope = [0.0] * d
            for i in now:
                miss = sum(a * b for a, b in zip(w, rows[i])) - rows[i][d]
                gathered += miss * miss
                for j in range(d):
                    slope[j] += 2 * miss * rows[i][j] / len(now)
            speed = [push * a + b for a, b in zip(speed, slope)]
            now_rate = rate * min(1.0, s / warm)
            w = [a - now_rate * b for a, b in zip(w, speed)]
            if not waiting:
                if best is None or gathered / n < best:
                    best, best_w = gathered / n, w[:]
                gathered = 0.0
        for row in (w, speed, best_w):
            print(" ".join("%.6f" % v for v in row))
        print("%.6f %.6f %d %d" % (-1 if best is None else best, gathered, (n - len(waiting)) % n if waiting else 0, total))


main()
