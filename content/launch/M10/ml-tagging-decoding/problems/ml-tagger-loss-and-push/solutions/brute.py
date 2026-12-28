import sys
import itertools
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        B, T, K = (int(x) for x in data[at:at + 3])
        at += 3
        lengths = [int(x) for x in data[at:at + B]]
        at += B
        trans = [[float(x) for x in data[at + i * K:at + i * K + K]] for i in range(K)]
        at += K * K
        tags = [[int(x) for x in data[at + i * T:at + i * T + T]] for i in range(B)]
        at += B * T
        words = sum(lengths)
        loss = 0.0
        push = [[0.0] * K for _ in range(K)]
        rows = []
        for b in range(B):
            emit = [[float(x) for x in data[at + i * K:at + i * K + K]] for i in range(T)]
            at += T * K
            L = lengths[b]
            lines = []
            for y in itertools.product(range(K), repeat=L):
                s = sum(emit[i][y[i]] for i in range(L)) + sum(trans[y[i - 1]][y[i]] for i in range(1, L))
                lines.append((s, y))
            top = max(s for s, _ in lines)
            total = sum(math.exp(s - top) for s, _ in lines)
            true = tuple(tags[b][:L])
            grad = [[0.0] * K for _ in range(T)]
            for s, y in lines:
                share = math.exp(s - top) / total
                if y == true:
                    loss += top + math.log(total) - s
                    share -= 1.0
                for i in range(L):
                    grad[i][y[i]] += share / words
                    if i:
                        push[y[i - 1]][y[i]] += share / words
            rows += grad
        print("%.6f" % (loss / words))
        for row in push + rows:
            print(" ".join("%.6f" % v for v in row))


main()
