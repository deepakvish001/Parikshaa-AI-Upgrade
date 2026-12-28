import sys
import numpy as np


def tape_gradients(steps):
    out = []
    for name, *args in steps:
        if name == "given":
            out.append(args[0])
        elif name == "add":
            out.append(out[args[0]] + out[args[1]])
        elif name == "sub":
            out.append(out[args[0]] - out[args[1]])
        elif name == "mul":
            out.append(out[args[0]] * out[args[1]])
        elif name == "relu":
            out.append(np.maximum(0, out[args[0]]))
        elif name == "tanh":
            out.append(np.tanh(out[args[0]]))
        elif name == "scale":
            out.append(out[args[0]] * args[1])
        else:
            out.append(out[args[0]].sum(keepdims=True))
    grads = [None] * len(steps)
    grads[-1] = np.ones(1)

    def give(i, g):
        if len(out[i]) == 1 and len(g) > 1:
            g = g.sum(keepdims=True)
        grads[i] = g if grads[i] is None else grads[i] + g

    todo = [(len(steps) - 1, grads[-1])]
    grads = [None] * len(steps)

    def give(i, g):
        if len(out[i]) == 1 and len(g) > 1:
            g = g.sum(keepdims=True)
        todo.append((i, g))

    while todo:
        at, g = todo.pop()
        grads[at] = g if grads[at] is None else grads[at] + g
        name, *args = steps[at]
        if name == "add":
            give(args[0], g)
            give(args[1], g)
        elif name == "sub":
            give(args[0], g)
            give(args[1], -g)
        elif name == "mul":
            give(args[0], g * out[args[1]])
            give(args[1], g * out[args[0]])
        elif name == "relu":
            give(args[0], g * (out[args[0]] > 0))
        elif name == "tanh":
            give(args[0], g * (1 - out[at] ** 2))
        elif name == "scale":
            give(args[0], g * args[1])
        elif name == "sum":
            give(args[0], np.full(len(out[args[0]]), g[0]))
    asked = [i for i, step in enumerate(steps) if step[0] == "given"]
    return out[-1][0], [np.zeros(len(out[i])) if grads[i] is None else grads[i] for i in asked]


def main():
    data = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(data[0])):
        m = int(data[at])
        steps = []
        for text in data[at + 1:at + 1 + m]:
            w = text.split()
            if w[0] == "given":
                steps.append(("given", np.array(w[2:], dtype=np.float64)))
            elif w[0] == "scale":
                steps.append(("scale", int(w[1]), float(w[2])))
            else:
                steps.append((w[0],) + tuple(int(v) for v in w[1:]))
        at += 1 + m
        value, grads = tape_gradients(steps)
        print("%.6f" % (value + 0.0))
        for g in grads:
            print(" ".join("%.6f" % (v + 0.0) for v in g))


main()
