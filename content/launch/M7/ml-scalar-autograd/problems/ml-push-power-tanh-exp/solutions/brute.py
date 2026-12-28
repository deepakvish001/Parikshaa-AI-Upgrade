import sys
import math


def run(tape, leaf):
    val, rate = [], []
    for k, (op, a, b) in enumerate(tape):
        if op == "leaf":
            val.append(a)
            rate.append(1.0 if k == leaf else 0.0)
        elif op == "add":
            val.append(val[a] + val[b])
            rate.append(rate[a] + rate[b])
        elif op == "mul":
            val.append(val[a] * val[b])
            rate.append(rate[a] * val[b] + val[a] * rate[b])
        elif op == "pow":
            val.append(1.0 if b == 0 else val[a] ** b)
            rate.append(0.0 if b == 0 else rate[a] if b == 1 else b * val[a] ** (b - 1) * rate[a])
        elif op == "tanh":
            x = val[a]
            val.append(math.tanh(x))
            rate.append(0.0 if abs(x) > 300 else rate[a] * (2 / (math.exp(x) + math.exp(-x))) ** 2)
        else:
            val.append(math.exp(val[a]))
            rate.append(rate[a] * math.exp(val[a]))
    return val[-1], rate[-1]


def main():
    rows = [r.split() for r in sys.stdin.read().split("\n") if r.strip()]
    at = 1
    for _ in range(int(rows[0][0])):
        n = int(rows[at][0])
        tape = []
        for r in rows[at + 1:at + 1 + n]:
            if r[0] == "leaf":
                tape.append(("leaf", float(r[1]), None))
            elif r[0] in ("add", "mul"):
                tape.append((r[0], int(r[1]), int(r[2])))
            else:
                tape.append((r[0], int(r[1]), float(r[2]) if r[0] == "pow" else None))
        at += n + 1
        out = [run(tape, -1)[0]]
        out += [run(tape, k)[1] for k in range(n) if tape[k][0] == "leaf"]
        print(" ".join("%.6f" % x for x in out))


main()
