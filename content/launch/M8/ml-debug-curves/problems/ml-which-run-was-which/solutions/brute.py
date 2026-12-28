import sys
import itertools
import math


def replay(a, start, rate, momentum, T):
    w = list(start)
    v = [0.0] * len(w)
    out = []
    for _ in range(T):
        out.append(sum(x * y * y for x, y in zip(a, w)) / 2)
        for j in range(len(w)):
            v[j] = momentum * v[j] + a[j] * w[j]
            w[j] -= rate * v[j]
    return out


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(count):
        nonlocal at
        at += count
        return [float(x) for x in data[at - count:at]]

    for _ in range(int(data[0])):
        k, d, T = [int(x) for x in take(3)]
        a, start = take(d), take(d)
        settings = [take(2) for _ in range(k)]
        logs = [take(T) for _ in range(k)]
        plays = [replay(a, start, r, m, T) for r, m in settings]
        far = []
        for log in logs:
            far.append([sum((math.log(max(x, 1e-12)) - math.log(max(y, 1e-12))) ** 2 for x, y in zip(log, p)) for p in plays])
        best = None
        for order in itertools.permutations(range(k)):
            total = sum(far[r][c] for r, c in enumerate(order))
            if best is None or total < best[0] - 1e-9:
                best = (total, order)
        print(*best[1])
        print("%.8f" % best[0])


main()
