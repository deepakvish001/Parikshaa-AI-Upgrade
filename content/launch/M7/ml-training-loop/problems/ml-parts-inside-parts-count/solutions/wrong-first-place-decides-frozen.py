import sys
import numpy as np


class Sheet:
    def __init__(self, shape):
        self.shape = shape


class Part:
    def __init__(self, frozen):
        self.frozen = frozen
        self.weights, self.notes, self.inner = {}, {}, {}


def take_stock(root):
    first, cold, saved = {}, set(), []

    def walk(part, path, frozen):
        frozen = frozen or part.frozen
        for name, sheet in part.weights.items():
            saved.append(path + name)
            if id(sheet) not in first:
                first[id(sheet)] = (path + name, int(np.prod(sheet.shape)))
                if frozen:
                    cold.add(id(sheet))
        for name in part.notes:
            saved.append(path + name)
        for name, below in part.inner.items():
            walk(below, path + name + ".", frozen)

    walk(root, "", False)
    learning = sum(count for key, (_, count) in first.items() if key not in cold)
    return list(first.values()), learning, saved


def main():
    rows = [r.split() for r in sys.stdin.read().split("\n")]
    at = 1
    for _ in range(int(rows[0][0])):
        s, p, m = (int(v) for v in rows[at])
        at += 1
        sheets = [Sheet(tuple(int(v) for v in r[1:])) for r in rows[at:at + s]]
        at += s
        parts = [Part(v == "1") for v in rows[at]]
        at += 1
        for kind, owner, name, what in rows[at:at + m]:
            part = parts[int(owner)]
            if kind == "weight":
                part.weights[name] = sheets[int(what)]
            elif kind == "note":
                part.notes[name] = sheets[int(what)]
            else:
                part.inner[name] = parts[int(what)]
        at += m
        weights, learning, saved = take_stock(parts[0])
        print(len(weights), sum(count for _, count in weights), learning)
        for name, count in weights:
            print(name, count)
        print(len(saved))
        for name in saved:
            print(name)


main()
