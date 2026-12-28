import math
import random
import sys


def main():
    given = open(sys.argv[1]).read().split()
    said = open(sys.argv[3]).read().split()
    code, n, q, bar = given[0], int(given[3]), int(given[4]), float(given[5])
    if len(said) != q:
        print("expected %d guesses, got %d" % (q, len(said)))
        return 1
    draw = lambda *what: random.Random("chitra-sabha:%s:%s" % (code, ":".join(map(str, what)))).gauss(0, 1)
    base = 3.1 + 0.15 * draw("base")
    total = 0.0
    at = 6 + 3 * n
    for i in range(q):
        try:
            guess = float(said[i])
        except ValueError:
            guess = math.nan
        if not math.isfinite(guess) or abs(guess) > 1e6:
            print("guess %d is not a usable number" % (i + 1))
            return 1
        u, f = given[at + 2 * i], given[at + 2 * i + 1]
        star = base + 0.65 * draw("m", u) + 0.75 * draw("f", f) + 0.3 * draw("c", u, f)
        star = min(5.0, max(1.0, round(star * 2) / 2))
        total += (guess - star) ** 2
    rmse = math.sqrt(total / q)
    if rmse > bar + 1e-9:
        print("RMSE %.4f is above the bar %.4f" % (rmse, bar))
        return 1
    return 0


sys.exit(main())
