import sys
import math


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        n, d, size, steps, state = (int(next(data)) for _ in range(5))
        lr, rate, b = (float(next(data)) for _ in range(3))
        w = [float(next(data)) for _ in range(d)]
        rows = [[float(next(data)) for _ in range(d + 1)] for _ in range(n)]
        stream = []
        for _ in range(steps * (size + d)):
            state = (state * 1103515245 + 12345) % 2147483648
            stream.append(state)
        picked = [0] * n
        at = 0
        for _ in range(steps):
            batch = [s * n // 2147483648 for s in stream[at:at + size]]
            kept = [j for j in range(d) if stream[at + size + j] / 2147483648 >= rate]
            at += size + d
            down = [0.0] * d
            down_b = 0.0
            for i in batch:
                picked[i] += 1
                z = b + sum(rows[i][j] / (1 - rate) * w[j] for j in kept)
                p = 1 / (1 + math.exp(-z)) if z > 0 else math.exp(z) / (1 + math.exp(z))
                gap = p - rows[i][d]
                down_b += gap
                for j in kept:
                    down[j] += gap * rows[i][j] / (1 - rate)
            w = [v - lr * g / size for v, g in zip(w, down)]
            b -= lr * down_b / size
        print(" ".join("%.8f" % v for v in w + [b]))
        print(" ".join(map(str, picked)))


main()
