import sys
import math


def chance(gaps):
    if max(gaps) > 700:
        return 0.0
    return 1 / sum(math.exp(g) for g in gaps)


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        m, K = int(next(data)), int(next(data))
        total, lines = 0.0, []
        for _ in range(m):
            z = [float(next(data)) for _ in range(K)]
            u, y = float(next(data)), int(next(data))
            if u > 0:
                s = u + math.log1p(math.exp(-u))
                gate = 1 / (1 + math.exp(-u))
            else:
                s = math.log1p(math.exp(u))
                gate = math.exp(u) / (1 + math.exp(u))
            gaps = [s * (v - z[y]) for v in z]
            far = max(gaps)
            total += far + math.log(sum(math.exp(g - far) for g in gaps))
            e = [chance([s * (v - z[k]) for v in z]) for k in range(K)]
            e[y] = -sum(e[k] for k in range(K) if k != y)
            pull = sum(e[k] * (z[k] - z[y]) for k in range(K))
            lines.append(" ".join("%.8f" % (v / m) for v in [s * q for q in e] + [gate * pull]))
        print("%.8f" % (total / m))
        print("\n".join(lines))


main()
