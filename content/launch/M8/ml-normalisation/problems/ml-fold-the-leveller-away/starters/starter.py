import sys
import numpy as np


def fold_layers(weight, bias, groups, before, after, eps):
    pass


def one_window(weight, bias, groups, window):
    cout, q, h, w = weight.shape
    blocks = window.reshape(groups, q, h, w)
    seen = np.repeat(blocks, cout // groups, axis=0)
    return (weight * seen).sum(axis=(1, 2, 3)) + bias


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return np.array(data[at - size:at], dtype=np.float64).reshape(shape)

    out = []
    for _ in range(int(data[0])):
        cin, cout, groups, h, w, has_bias, has_before = (int(v) for v in data[at:at + 7])
        eps = float(data[at + 7])
        at += 8
        weight = take(cout, cin // groups, h, w)
        bias = take(cout) if has_bias else None
        before = take(4, cin) if has_before else None
        after = take(4, cout)
        window = take(cin, h, w)
        new, add = fold_layers(weight, bias, groups, before, after, eps)
        proof = one_window(new, add, groups, window)
        for o in range(cout):
            row = [proof[o], add[o]] + new[o].ravel().tolist()
            out.append(" ".join("%.7f" % v for v in row))
    print("\n".join(out))


main()
