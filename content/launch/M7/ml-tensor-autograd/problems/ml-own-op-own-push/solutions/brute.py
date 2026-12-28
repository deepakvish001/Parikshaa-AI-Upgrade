import sys
import math


def play(tape, node, spot):
    made = []
    for at, w in enumerate(tape):
        op = w[0]
        if op == "leaf":
            r, c = int(w[1]), int(w[2])
            cell = [(float(x), 1.0 if (at, i) == (node, spot) else 0.0) for i, x in enumerate(w[3:])]
            made.append([cell[i * c:i * c + c] for i in range(r)])
            continue
        a = made[int(w[1])]
        if op == "add":
            b = made[int(w[2])]
            new = [[(p + q, dp + dq) for (p, dp), (q, dq) in zip(x, y)] for x, y in zip(a, b)]
        elif op == "mul":
            b = made[int(w[2])]
            new = [[(p * q, dp * q + dq * p) for (p, dp), (q, dq) in zip(x, y)] for x, y in zip(a, b)]
        elif op == "scale":
            k = float(w[2])
            new = [[(p * k, dp * k) for p, dp in x] for x in a]
        elif op == "tanh":
            new = [[(math.tanh(p), dp * (1 - math.tanh(p) ** 2)) for p, dp in x] for x in a]
        elif op == "top":
            new = []
            for x in a:
                big = max(p for p, _ in x)
                part = [math.exp(p - big) for p, _ in x]
                new.append([(big + math.log(sum(part)), sum(e * dp for e, (_, dp) in zip(part, x)) / sum(part))])
        else:
            step, lo, hi = float(w[2]), float(w[3]), float(w[4])
            new = [[(min(hi, max(lo, step * math.floor(p / step + 0.5))), dp if lo <= p <= hi else 0.0) for p, dp in x] for x in a]
        made.append(new)
    return made[-1]


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        n = int(lines[at])
        tape = [x.split() for x in lines[at + 1:at + 1 + n]]
        at += n + 1
        print(" ".join("%.6f" % v for row in play(tape, -1, -1) for v, _ in row))
        for i, w in enumerate(tape):
            if w[0] == "leaf":
                print(" ".join("%.6f" % sum(d for row in play(tape, i, j) for _, d in row) for j in range(len(w) - 3)))


main()
