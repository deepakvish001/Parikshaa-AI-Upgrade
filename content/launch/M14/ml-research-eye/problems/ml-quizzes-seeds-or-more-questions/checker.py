import math
import sys


def main():
    data = open(sys.argv[1]).read().split()
    want = open(sys.argv[2]).read().split()
    got = open(sys.argv[3]).read().split()
    if len(got) != len(want):
        return "expected %d numbers, got %d" % (len(want), len(got))
    at = 1
    for case in range(int(data[0])):
        D, S, I, quiz, seed, question, answer, budget = [int(x) for x in data[at:at + 8]]
        at += 8 + D * S * I
        w, g = want[9 * case:9 * case + 9], got[9 * case:9 * case + 9]
        where = "case %d: " % (case + 1)
        try:
            w = [float(x) for x in w[:6]]
            v = [float(x) for x in g[:6]]
        except ValueError:
            return where + "not a number"
        for x, z in zip(v, w):
            if not math.isfinite(x) or abs(x - z) > 1e-6 * max(1.0, abs(z)):
                return where + "%.12f expected, got %r" % (z, x)
        if not all(x.isascii() and x.isdigit() and len(x) < 12 for x in g[6:]):
            return where + "the split must be three whole numbers"
        d, s, i = [int(x) for x in g[6:]]
        if min(d, s, i) < 1:
            return where + "the split must be at least 1 1 1"
        if d * quiz + s * seed + d * i * question + d * s * i * answer > budget:
            return where + "the split costs more than the budget"
        a, b, c, q, e = [max(0.0, x) for x in w[:5]]
        err = math.sqrt(a / d + b / s + c / (d * s) + q / (d * i) + e / (d * s * i))
        if err > w[5] + 5e-6 * max(1.0, w[5]):
            return where + "this split has error %.8f, a better one exists" % err
        if err < w[5] - 5e-6 * max(1.0, w[5]):
            return where + "this split beats the reference: tell the author"
    return ""


said = main()
if said:
    print(said)
    sys.exit(1)
