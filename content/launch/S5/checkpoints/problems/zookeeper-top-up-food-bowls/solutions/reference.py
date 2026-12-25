import sys


def bowl_log(kind, a, b):
    # Return the list of grams recorded by the actions of type 2.
    grams = []
    extra = []
    taken = []
    for t, x, y in zip(kind, a, b):
        if t == 1:  # viz: action
            grams.append(x)
            extra.append(0)
        elif t == 2:
            if not grams:
                taken.append(-1)
                continue
            carry = extra.pop()
            taken.append(grams.pop() + carry)
            if extra:
                extra[-1] += carry
        elif grams:
            extra[-1] += y
            if x < len(extra):
                extra[-1 - x] -= y
    return taken


def main():
    data = iter(map(int, sys.stdin.read().split()))
    q = next(data)
    kind, a, b = [0] * q, [0] * q, [0] * q
    for i in range(q):
        kind[i] = next(data)
        if kind[i] != 2:
            a[i] = next(data)
        if kind[i] == 3:
            b[i] = next(data)
    print(*bowl_log(kind, a, b), sep="\n")


main()
