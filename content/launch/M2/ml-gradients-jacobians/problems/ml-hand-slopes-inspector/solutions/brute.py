import sys


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        head = lines[at].split()
        n, d = int(head[0]), int(head[1])
        lam, h, tol = map(float, head[2:])
        x, claimed, y = ([float(v) for v in lines[at + k].split()] for k in (1, 2, 3))
        A = [[float(v) for v in lines[at + 4 + i].split()] for i in range(n)]
        at += 4 + n
        errors, wrong = [], []
        for j in range(d):
            # (q(x+h) - q(x-h)) / 2h is q'(x) for a square, and 4x^3 + 4xh^2 for a fourth power
            slope = 0.0
            for i in range(n):
                miss = sum(a * b for a, b in zip(A[i], x)) - y[i]
                slope += 2 * miss * A[i][j] / n
            slope += lam * (4 * x[j] ** 3 + 4 * x[j] * h * h)
            r = abs(claimed[j] - slope) / max(abs(claimed[j]), abs(slope), 0.001)
            errors.append(r)
            if r > tol:
                wrong.append(j)
        print(" ".join("%.6f" % r for r in errors))
        print(" ".join(map(str, [len(wrong)] + wrong)))


main()
