import sys


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n, k, size, lr = int(data[pos]), int(data[pos + 1]), int(data[pos + 2]), float(data[pos + 3])
        pos += 4
        rows = []
        for _ in range(n):
            rows.append([float(v) for v in data[pos:pos + k + 1]])
            pos += k + 1
        theta = [0.0] * (k + 1)
        waiting = []
        for number, row in enumerate(rows):
            waiting.append(row)
            if len(waiting) < size and number < n - 1:
                continue
            slope = [0.0] * (k + 1)
            for r in waiting:
                inputs = r[:k] + [1.0]
                miss = sum(p * q for p, q in zip(inputs, theta)) - r[k]
                for j in range(k + 1):
                    slope[j] += 2 * miss * inputs[j] / len(waiting)
            theta = [p - lr * s for p, s in zip(theta, slope)]
            waiting = []
        print(" ".join("%.8f" % v for v in theta))


main()
