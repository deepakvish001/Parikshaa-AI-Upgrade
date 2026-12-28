import sys
import numpy as np


def fold_layers(weight, bias, groups, before, after, eps):
    cout, q = weight.shape[:2]
    new = weight.astype(np.float64)
    add = np.zeros(cout) if bias is None else bias.astype(np.float64)
    if before is not None:
        mean, var, gain, shift = before
        scale = gain / np.sqrt(var + eps)
        const = shift - mean * scale
        block = np.arange(cout) // (cout // groups)
        source = block[:, None] * q + np.arange(q)
        add = add + (weight.sum(axis=(2, 3)) * const[source]).sum(axis=1)
        new = new * scale[source][:, :, None, None]
    mean, var, gain, shift = after
    scale = gain / (np.sqrt(var) + eps)
    new = new * scale[:, None, None, None]
    add = (add - mean) * scale + shift
    return new, add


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
