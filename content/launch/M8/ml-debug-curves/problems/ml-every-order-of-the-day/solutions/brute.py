import sys
from itertools import permutations


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        n = int(next(data))
        s0, c0, lr, q = (float(next(data)) for _ in range(4))
        x = [float(next(data)) for _ in range(n)]
        y = [float(next(data)) for _ in range(n)]
        slopes, biases = [], []
        for order in permutations(range(n)):
            s, c = s0, c0
            for i in order:
                e = s * x[i] + c - y[i]
                s, c = s - 2 * lr * e * x[i], c - 2 * lr * e
            slopes.append(s)
            biases.append(c)
        guesses = [s * q + c for s, c in zip(slopes, biases)]
        mid = sum(guesses) / len(guesses)
        spread = sum((g - mid) ** 2 for g in guesses) / len(guesses)
        print("%.8f %.8f %.8f" % (sum(slopes) / len(slopes), sum(biases) / len(biases), spread))


main()
