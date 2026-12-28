import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        tape = []
        for _ in range(k):
            size = 3 if data[at] in ("add", "mul", "pow") else 2
            tape.append(data[at:at + size])
            at += size
        d = [float(v) for v in data[at:at + n]]
        at += n
        slopes, bends = [], []
        for i in range(n):
            nodes = []
            for node, parts in enumerate(tape):
                op = parts[0]
                if op == "leaf":
                    along = d[node] if node < n else 0.0
                    nodes.append((float(parts[1]), 1.0 if node == i else 0.0, along, 0.0))
                    continue
                x, p, q, r = nodes[int(parts[1])]
                if op == "add":
                    y, p2, q2, r2 = nodes[int(parts[2])]
                    nodes.append((x + y, p + p2, q + q2, r + r2))
                    continue
                if op == "mul":
                    y, p2, q2, r2 = nodes[int(parts[2])]
                    nodes.append((x * y, p * y + x * p2, q * y + x * q2, r * y + p * q2 + q * p2 + x * r2))
                    continue
                if op == "pow":
                    c = int(parts[2])
                    v = x ** c
                    one = c * x ** (c - 1) if c >= 1 else 0.0
                    two = c * (c - 1) * x ** (c - 2) if c >= 2 else 0.0
                elif op == "tanh":
                    v = math.tanh(x)
                    one = 1 / math.cosh(x) ** 2
                    two = -2 * v * one
                else:
                    v = one = two = math.exp(x)
                nodes.append((v, one * p, one * q, two * p * q + one * r))
            slopes.append(nodes[-1][1])
            bends.append(nodes[-1][3])
        print("%.6f" % nodes[-1][0])
        print(" ".join("%.6f" % v for v in slopes))
        print(" ".join("%.6f" % v for v in bends))


main()
