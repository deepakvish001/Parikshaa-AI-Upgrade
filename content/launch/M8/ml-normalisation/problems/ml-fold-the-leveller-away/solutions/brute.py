import sys
import math


def levelled(value, layer, c, eps):
    mean, var, gain, shift = (row[c] for row in layer)
    return gain * (value - mean) / math.sqrt(var + eps) + shift


def three_layers(o, window, weight, bias, groups, before, after, eps):
    cin, cout = len(window), len(weight)
    q = cin // groups
    first = o // (cout // groups) * q
    seen = []
    for c in range(first, first + q):
        for v in window[c]:
            seen.append(levelled(v, before, c, eps) if before else v)
    total = sum(w * v for w, v in zip(weight[o], seen))
    if bias:
        total += bias[o]
    return levelled(total, after, o, eps)


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = []
        for _ in range(rows):
            out.append([float(v) for v in data[at:at + cols]])
            at += cols
        return out

    for _ in range(int(data[0])):
        cin, cout, groups, h, w, has_bias, has_before = (int(v) for v in data[at:at + 7])
        eps = float(data[at + 7])
        at += 8
        q = cin // groups
        weight = table(cout, q * h * w)
        bias = table(1, cout)[0] if has_bias else None
        before = table(4, cin) if has_before else None
        after = table(4, cout)
        window = table(cin, h * w)
        for o in range(cout):
            rest = (weight, bias, groups, before, after, eps)
            blank = [[0.0] * (h * w) for _ in range(cin)]
            base = three_layers(o, blank, *rest)
            row = [three_layers(o, window, *rest), base]
            first = o // (cout // groups) * q
            for c in range(first, first + q):
                for p in range(h * w):
                    blank[c][p] = 1.0
                    row.append(three_layers(o, blank, *rest) - base)
                    blank[c][p] = 0.0
            print(" ".join("%.7f" % v for v in row))


main()
