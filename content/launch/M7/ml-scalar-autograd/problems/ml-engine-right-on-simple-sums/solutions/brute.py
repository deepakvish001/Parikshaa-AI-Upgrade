import sys
import math


def main():
    rows = [r.split() for r in sys.stdin.read().split("\n") if r.strip()]
    at = 1
    for _ in range(int(rows[0][0])):
        n = int(rows[at][0])
        tape = rows[at + 1:at + 1 + n]
        at += n + 1
        val = []
        for r in tape:
            if r[0] == "leaf":
                val.append(float(r[1]))
            elif r[0] == "tanh":
                val.append(math.tanh(val[int(r[1])]))
            else:
                a, b = val[int(r[1])], val[int(r[2])]
                val.append(a + b if r[0] == "add" else a * b)
        out = [val[-1]]
        for leaf in range(n):
            if tape[leaf][0] != "leaf":
                continue
            rate = []
            for k, r in enumerate(tape):
                if r[0] == "leaf":
                    rate.append(1.0 if k == leaf else 0.0)
                elif r[0] == "tanh":
                    rate.append(rate[int(r[1])] * (1 - val[k] ** 2))
                else:
                    i, j = int(r[1]), int(r[2])
                    rate.append(rate[i] + rate[j] if r[0] == "add" else rate[i] * val[j] + rate[j] * val[i])
            out.append(rate[-1])
        print(" ".join("%.6f" % x for x in out))


main()
