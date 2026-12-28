import sys


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n, k, b = int(data[pos]), int(data[pos + 1]), float(data[pos + 2])
        pos += 3
        rows = []
        for _ in range(n):
            rows.append([float(v) for v in data[pos:pos + k]])
            pos += k
        weights = [float(v) for v in data[pos:pos + k]]
        pos += k
        prices = [float(v) for v in data[pos:pos + n]]
        pos += n
        total, worst = 0.0, 0.0
        for row, price in zip(rows, prices):
            guess = b
            for value, weight in zip(row, weights):
                guess += value * weight
            miss = abs(guess - price)
            total += miss * miss
            worst = max(worst, miss)
        print("%.8f %.8f" % (total / n, worst))


main()
