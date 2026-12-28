import sys
import math


def share_on(day, T, shift, top):
    def f(t):
        return math.cos((t / T + shift) / (1 + shift) * math.pi / 2) ** 2
    share = 1.0
    for t in range(1, day + 1):
        share *= 1 - min(1 - f(t) / f(t - 1), top)
    return share


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        T, shift, top, cap = int(data[at]), float(data[at + 1]), float(data[at + 2]), float(data[at + 3])
        kind, N, D = int(data[at + 4]), int(data[at + 5]), int(data[at + 6])
        at += 7
        days = [int(v) for v in data[at:at + N]]
        at += N
        numbers = [float(v) for v in data[at:at + 2 * N * D]]
        at += 2 * N * D
        weights, total = [], 0.0
        for i in range(N):
            share = share_on(days[i], T, shift, top)
            a, b = math.sqrt(share), math.sqrt(1 - share)
            # how far the clean photo moves when the guess moves by 1
            move = {0: b / a, 1: 1.0, 2: b}[kind]
            rule = min(share / (1 - share), cap)
            loss = 0.0
            for k in range(D):
                gap = (numbers[i * D + k] - numbers[(N + i) * D + k]) * move
                loss += rule * gap * gap / D
            weights.append(rule * move * move)
            total += loss / N
        print(" ".join("%.9f" % w for w in weights))
        print("%.9f" % total)


main()
