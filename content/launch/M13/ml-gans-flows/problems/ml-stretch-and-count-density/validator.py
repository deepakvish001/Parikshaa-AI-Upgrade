import sys

import numpy as np

DATA = sys.stdin.read().split("\n")
if DATA and DATA[-1] == "":
    DATA.pop()
AT = 0


def need(ok, message):
    if not ok:
        print(f"line {AT}: {message}", file=sys.stderr)
        sys.exit(1)


def line():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    text = DATA[AT - 1]
    need(text == text.strip() and "  " not in text, "spaces at an end, or two together")
    return text


def ints(count=None, lo=None, hi=None):
    out = []
    for x in line().split(" "):
        need(x.lstrip("-").isdigit() and str(int(x)) == x, f"{x!r} is not a plain integer")
        out.append(int(x))
    need(count is None or len(out) == count, f"expected {count} numbers, found {len(out)}")
    need(lo is None or min(out) >= lo, f"a number is below {lo}")
    need(hi is None or max(out) <= hi, f"a number is above {hi}")
    return out


def far_from_singular(A):
    d = len(A)
    M = [list(r) for r in A]
    top = max(abs(v) for r in M for v in r)
    for c in range(d):
        best = max(range(c, d), key=lambda r: abs(M[r][c]))
        if abs(M[best][c]) <= 1e-4 * top:
            return False
        M[c], M[best] = M[best], M[c]
        for r in range(c + 1, d):
            f = M[r][c] / M[c][c]
            if f:
                M[r] = [a - f * b for a, b in zip(M[r], M[c])]
    return True


def floats(k, most):
    row = [float(v) for v in line().split()]
    need(len(row) == k and all(abs(v) <= most for v in row), "a row of numbers of the right length")
    return row


def clear_of_the_bends(X, layers):
    """Undo the layers; at every leaky layer each coordinate must be more than 1e-9 away from 0."""
    h = np.array(X)
    for layer in reversed(layers):
        if layer[0] == "affine":
            h = np.linalg.solve(np.array(layer[1]), (h - np.array(layer[2])).T).T
        elif layer[0] == "leaky":
            if np.abs(h).min() <= 1e-9:
                return False
            h = np.where(h < 0, h / layer[1], h)
        else:
            before = np.empty_like(h)
            before[:, layer[1]] = h
            h = before
    return True


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    n, d, L = ints(3, 1, 1500)
    need(d <= 40 and L <= 24, "d is at most 40 and L at most 24")
    total += n * d
    layers = []
    for _ in range(L):
        word = line().split()
        if word[0] == "affine":
            need(len(word) == 1, "affine stands alone")
            A = [floats(d, 1e10) for _ in range(d)]
            need(far_from_singular(A), "A is far from singular")
            layers.append(("affine", A, floats(d, 1e10)))
        elif word[0] == "leaky":
            need(len(word) == 2 and 0.01 <= float(word[1]) <= 100, "a slope from 0.01 to 100")
            layers.append(("leaky", float(word[1])))
        else:
            need(word[0] == "permute" and sorted(map(int, word[1:])) == list(range(d)), "a permutation")
            layers.append(("permute", [int(v) for v in word[1:]]))
    need(clear_of_the_bends([floats(d, 1000) for _ in range(n)], layers), "a coordinate too near 0 where a leaky layer acts")
need(total <= 60000, "the sum of n * d is at most 60000")

need(AT == len(DATA), "extra lines at the end")
