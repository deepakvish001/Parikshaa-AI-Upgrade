import sys
import math


def turned(x, p, speeds):
    out = []
    for j, w in enumerate(speeds):
        a, b = x[2 * j], x[2 * j + 1]
        c, s = math.cos(p * w), math.sin(p * w)
        out += [a * c - b * s, a * s + b * c]
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        B, nq, nk, d, old, base = [int(x) for x in data[at:at + 6]]
        slow, fast = float(data[at + 6]), float(data[at + 7])
        at += 8
        first, second = [], []
        for _ in range(B):
            N = int(data[at])
            at += 1
            rows = []
            for _ in range(nq + nk):
                rows.append((int(data[at]), [float(x) for x in data[at + 1:at + 1 + d]]))
                at += 1 + d
            stretch = N / old if N > old else 1.0
            speeds, factors = [], []
            for j in range(d // 2):
                w = 1 / base ** (2 * j / d)
                turns = old * w / (2 * math.pi)
                if turns >= fast:
                    f = 1.0
                elif turns <= slow:
                    f = stretch
                else:
                    f = stretch ** (math.log(fast / turns) / math.log(fast / slow))
                speeds.append(w)
                factors.append(f)
            new = [w / f for w, f in zip(speeds, factors)]
            a = [turned(x, p, speeds) for p, x in rows]
            b = [turned(x, p, new) for p, x in rows]
            change = []
            for i in range(nq):
                worst = 0.0
                for j in range(nq, nq + nk):
                    one = sum(x * y for x, y in zip(a[i], a[j]))
                    two = sum(x * y for x, y in zip(b[i], b[j]))
                    worst = max(worst, abs(two - one) / math.sqrt(d))
                change.append(worst)
            first.append(factors)
            second.append(change)
        for row in first + second:
            print(" ".join("%.6f" % x for x in row))


main()
