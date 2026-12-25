import sys
from fractions import Fraction


def reduce(vec, val, basis):
    for pivot, (row, value) in basis.items():
        f = vec.get(pivot)
        if f:
            for key, x in row.items():
                vec[key] = vec.get(key, 0) - f * x
                if not vec[key]:
                    del vec[key]
            val -= f * value
    return vec, val


def main():
    data = sys.stdin.read().split()
    q = int(data[1])
    at = 2
    basis = {}
    for _ in range(q):
        kind, a, b = data[at], int(data[at + 1]), int(data[at + 2])
        at += 3
        vec = {a: Fraction(1), b: Fraction(1)}
        if kind == "?":
            rest, val = reduce(vec, Fraction(0), basis)
            print(-1 if rest else int(-val))
            continue
        s = int(data[at])
        at += 1
        vec, val = reduce(vec, Fraction(s), basis)
        if not vec:
            continue
        pivot = min(vec)
        f = vec[pivot]
        vec = {k: x / f for k, x in vec.items()}
        val /= f
        for other, (row, value) in list(basis.items()):
            g = row.get(pivot)
            if g:
                new = dict(row)
                for k, x in vec.items():
                    new[k] = new.get(k, 0) - g * x
                    if not new[k]:
                        del new[k]
                basis[other] = (new, value - g * val)
        basis[pivot] = (vec, val)


main()
