import sys
import numpy as np


def try_rates(a, c, start, rates, k):
    q = 1.0 - 2.0 * a * rates
    tiny = 1e-9
    names = np.select(
        [np.abs(q) < tiny, np.abs(q + 1) < tiny, q > 0.9 + tiny, q > 0, q > -1],
        ["lands", "swings", "crawls", "glides", "bounces"],
        "escapes",
    )
    if start == c:
        return list(names), np.full(len(rates), float(c))
    with np.errstate(over="ignore"):
        d = (start - c) * np.abs(q) ** k
    return list(names), np.where(np.abs(d) > 1e6, np.inf, c + d)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, k = int(data[at]), int(data[at + 1])
        a, c, start = float(data[at + 2]), float(data[at + 3]), float(data[at + 4])
        at += 5
        rates = np.array(data[at:at + m], dtype=np.float64)
        at += m
        names, places = try_rates(a, c, start, rates, k)
        for name, x in zip(names, places):
            print(name, "far" if np.isinf(x) else "%.6f" % x)


main()
