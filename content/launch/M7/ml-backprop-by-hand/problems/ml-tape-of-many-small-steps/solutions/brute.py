import sys
import math


def run(steps, chosen, entry):
    out = []
    for at, step in enumerate(steps):
        name = step[0]
        if name == "given":
            out.append([(v, 1.0 if at == chosen and p == entry else 0.0) for p, v in enumerate(step[1])])
            continue
        a = out[step[1]]
        if name == "sum":
            out.append([(sum(v for v, _ in a), sum(g for _, g in a))])
        elif name == "relu":
            out.append([(v, g) if v > 0 else (0.0, 0.0) for v, g in a])
        elif name == "tanh":
            out.append([(math.tanh(v), g * (1 - math.tanh(v) ** 2)) for v, g in a])
        elif name == "scale":
            out.append([(v * step[2], g * step[2]) for v, g in a])
        else:
            b = out[step[2]]
            size = max(len(a), len(b))
            now = []
            for p in range(size):
                x, dx = a[p if len(a) > 1 else 0]
                y, dy = b[p if len(b) > 1 else 0]
                if name == "add":
                    now.append((x + y, dx + dy))
                elif name == "sub":
                    now.append((x - y, dx - dy))
                else:
                    now.append((x * y, dx * y + x * dy))
            out.append(now)
    return out[-1][0]


def main():
    data = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(data[0])):
        m = int(data[at])
        steps = []
        for text in data[at + 1:at + 1 + m]:
            w = text.split()
            if w[0] == "given":
                steps.append(("given", [float(v) for v in w[2:]]))
            elif w[0] == "scale":
                steps.append(("scale", int(w[1]), float(w[2])))
            else:
                steps.append((w[0],) + tuple(int(v) for v in w[1:]))
        at += 1 + m
        print("%.6f" % (run(steps, -1, 0)[0] + 0.0))
        for s, step in enumerate(steps):
            if step[0] == "given":
                print(" ".join("%.6f" % (run(steps, s, p)[1] + 0.0) for p in range(len(step[1]))))


main()
