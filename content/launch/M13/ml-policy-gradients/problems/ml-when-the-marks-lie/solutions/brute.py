import sys
import math


def chances(message, beta):
    z = [a + beta * q for a, q, _ in message]
    top = max(z)
    e = [math.exp(x - top) for x in z]
    total = math.fsum(e)
    return [x / total for x in e]


def slope(messages, beta):
    parts = []
    for message in messages:
        p = chances(message, beta)
        for i in range(len(message)):
            for j in range(i):
                parts.append(p[i] * p[j] * (message[i][1] - message[j][1]) * (message[i][2] - message[j][2]))
    return math.fsum(parts) / len(messages)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        M, top = int(data[at]), float(data[at + 1])
        at += 2
        messages = []
        for _ in range(M):
            n = int(data[at])
            at += 1
            rows = [[float(x) for x in data[at + k * n:at + (k + 1) * n]] for k in range(3)]
            at += 3 * n
            messages.append(list(zip(*rows)))
        if slope(messages, 0.0) <= 0:
            best = 0.0
        elif slope(messages, top) > 1e-12:
            best = top
        else:
            lo, hi = 0.0, top
            for _ in range(60):
                mid = (lo + hi) / 2
                if slope(messages, mid) > 0:
                    lo = mid
                else:
                    hi = mid
            best = lo
        gain, far = [], []
        for message in messages:
            p, new = chances(message, 0.0), chances(message, best)
            home = message[0][2]
            gain.append(math.fsum((b - a) * (m[2] - home) for a, b, m in zip(p, new, message)))
            # log of new / p, without a log of 0
            shift = max(a + best * q for a, q, _ in message)
            up = math.log(math.fsum(math.exp(a + best * q - shift) for a, q, _ in message)) + shift
            shift = max(a for a, _, _ in message)
            down = math.log(math.fsum(math.exp(a - shift) for a, _, _ in message)) + shift
            far.append(math.fsum(b * (best * m[1] - up + down) for b, m in zip(new, message)))
        print("%.6f %.6f %.6f" % tuple(round(x, 6) + 0.0 for x in (best, math.fsum(gain) / M, math.fsum(far) / M)))


main()
