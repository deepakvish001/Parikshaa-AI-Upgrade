import sys
import numpy as np


def train_in_groups(params, grads, rules, factors):
    def group_of(name, w):
        for i, (kind, value, _, _, _) in enumerate(rules):
            if kind == "dim" and w.ndim == value:
                return i
            if kind == "start" and name.startswith(value):
                return i
            if kind == "end" and name.endswith(value):
                return i
        return -1

    rules = rules[::-1]
    groups = [group_of(name, w) for name, w in params]
    final = [w.copy() for _, w in params]
    memory = [np.zeros_like(w) for w in final]
    for s, factor in enumerate(factors):
        for i, group in enumerate(groups):
            if group < 0:
                continue
            _, _, rate, decay, beta = rules[group]
            memory[i] = beta * memory[i] + grads[s][i]
            final[i] = final[i] - rate * factor * (memory[i] + decay * final[i])
    return [len(rules) - 1 - g if g >= 0 else -1 for g in groups], final


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        p, steps, r = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        rules = []
        for _ in range(r):
            kind, value = data[at], data[at + 1]
            rate, decay, beta = (float(x) for x in data[at + 2:at + 5])
            rules.append((kind, int(value) if kind == "dim" else value, rate, decay, beta))
            at += 5
        factors = np.array(data[at:at + steps], dtype=np.float64)
        at += steps
        params, grads = [], [[] for _ in range(steps)]
        for _ in range(p):
            name, axes = data[at], int(data[at + 1])
            shape = tuple(int(x) for x in data[at + 2:at + 2 + axes])
            at += 2 + axes
            size = int(np.prod(shape))
            params.append((name, np.array(data[at:at + size], dtype=np.float64).reshape(shape)))
            at += size
            for s in range(steps):
                grads[s].append(np.array(data[at:at + size], dtype=np.float64).reshape(shape))
                at += size
        before = [w.copy() for _, w in params] + [g.copy() for row in grads for g in row]
        groups, final = train_in_groups(params, grads, rules, factors)
        after = [w for _, w in params] + [g for row in grads for g in row]
        if not all(np.array_equal(a, b) for a, b in zip(before, after)):
            print("an input was changed")
        for group, w in zip(groups, final):
            print(group, " ".join("%.6f" % x for x in np.asarray(w).ravel()))


main()
