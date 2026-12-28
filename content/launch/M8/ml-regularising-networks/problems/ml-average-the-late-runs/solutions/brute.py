import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = [[float(v) for v in data[at + i * cols:at + (i + 1) * cols]] for i in range(rows)]
        at += rows * cols
        return out

    for _ in range(int(data[0])):
        steps, skip, cycle, d, a, b, n, m = (int(v) for v in data[at:at + 8])
        at += 8
        run = table(steps, d * a + 2 * a + a * b + 2 * b + b + 1)
        train, test = table(n, d), table(m, d)
        stops = [s for s in range(1, steps + 1) if s > skip and (s - skip) % cycle == 0] or [steps]
        w = [sum(run[s - 1][i] for s in stops) / len(stops) for i in range(len(run[0]))]
        second = d * a + 2 * a
        for start, wide, units in ((0, d, a), (second, a, b)):
            new_train, new_test, means, spreads = [[] for _ in train], [[] for _ in test], [], []
            for u in range(units):
                gain = w[start + wide * units + u]
                shift = w[start + wide * units + units + u]
                z = [sum(row[k] * w[start + k * units + u] for k in range(wide)) for row in train]
                mean = sum(z) / n
                var = sum((v - mean) ** 2 for v in z) / n
                means.append(mean)
                spreads.append(var)
                for old, new in ((train, new_train), (test, new_test)):
                    for row, grown in zip(old, new):
                        value = sum(row[k] * w[start + k * units + u] for k in range(wide))
                        grown.append(max(0.0, gain * (value - mean) / math.sqrt(var + 0.00001) + shift))
            train, test = new_train, new_test
            print(" ".join("%.8f" % v for v in means))
            print(" ".join("%.8f" % v for v in spreads))
        out = w[-1 - b:-1]
        print(" ".join("%.8f" % (sum(x * y for x, y in zip(row, out)) + w[-1]) for row in test))


main()
