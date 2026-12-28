import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, k = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        val, row = [], []
        for node in range(k):
            op = data[at]
            if op == "leaf":
                val.append(float(data[at + 1]))
                row.append([1.0 if j == node else 0.0 for j in range(n)])
                at += 2
                continue
            i = int(data[at + 1])
            x, dx = val[i], row[i]
            if op in ("add", "mul", "pow"):
                j = int(data[at + 2])
                at += 3
            else:
                at += 2
            if op == "add":
                val.append(x + val[j])
                row.append([p + q for p, q in zip(dx, row[j])])
            elif op == "mul":
                y = val[j]
                val.append(x * y)
                row.append([p * y + x * q for p, q in zip(dx, row[j])])
            else:
                if op == "pow":
                    v = x ** j
                    local = 0.0 if j == 0 else j * x ** (j - 1)
                elif op == "tanh":
                    v = math.tanh(x)
                    local = 1 / math.cosh(x) ** 2
                else:
                    v = local = math.exp(x)
                val.append(v)
                row.append([local * p for p in dx])
        outs = [int(v) for v in data[at:at + m]]
        at += m
        print("forward %d" % n if n <= m else "reverse %d" % m)
        for o in outs:
            print(" ".join("%.6f" % v for v in row[o]))


main()
