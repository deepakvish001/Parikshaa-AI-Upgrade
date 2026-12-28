import sys
import numpy as np


def tape_gradients(steps):
    pass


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
