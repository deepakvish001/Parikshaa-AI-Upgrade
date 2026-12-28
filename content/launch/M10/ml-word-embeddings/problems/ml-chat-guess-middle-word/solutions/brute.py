import sys
from math import exp, log


def middle_word_step(A, B, ids, mask, y):
    V, d = len(A), len(A[0])
    J = 0.0
    slope_a = [[0.0] * d for _ in range(V)]
    slope_b = [[0.0] * d for _ in range(V)]
    used = sum(1 for m in mask if sum(m) > 0)
    for row, real, want in zip(ids, mask, y):
        near = [j for j, m in zip(row, real) if m]
        if not near:
            continue
        h = [sum(A[j][x] for j in near) / len(near) for x in range(d)]
        s = [sum(p * q for p, q in zip(h, b)) for b in B]
        top = max(s)
        e = [exp(v - top) for v in s]
        whole = sum(e)
        J += (top - s[want] + log(whole)) / used
        back = [0.0] * d
        for k in range(V):
            r = (e[k] / whole - (1 if k == want else 0)) / used
            for x in range(d):
                slope_b[k][x] += r * h[x]
                back[x] += r * B[k][x]
        for j in near:
            for x in range(d):
                slope_a[j][x] += back[x] / len(near)
    return J, slope_a, slope_b


def main():
    lines = [x.split() for x in sys.stdin.read().split("\n")]
    at = 1

    def take(rows, kind):
        nonlocal at
        block = [[kind(x) for x in r] for r in lines[at:at + rows]]
        at += rows
        return block

    for _ in range(int(lines[0][0])):
        V, d, n, L = take(1, int)[0]
        A, B = take(V, float), take(V, float)
        ids, mask = take(n, int), take(n, int)
        J, slope_a, slope_b = middle_word_step(A, B, ids, mask, take(1, int)[0])
        print("%.6f" % J)
        for row in slope_a + slope_b:
            print(" ".join("%.6f" % x for x in row))


main()
