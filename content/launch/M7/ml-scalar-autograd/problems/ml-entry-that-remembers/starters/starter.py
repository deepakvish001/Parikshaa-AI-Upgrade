import sys
import numpy as np


class Entry:
    def __init__(self, value, parents=(), how="leaf"):
        pass

    def __add__(self, other):
        # TODO: a new Entry that remembers both sides
        return self

    def __mul__(self, other):
        # TODO
        return self


def written_out(entry):
    return ""


def count_behind(root):
    seen, todo = {id(root)}, [root]
    while todo:
        for p in todo.pop().parents:
            if id(p) not in seen:
                seen.add(id(p))
                todo.append(p)
    return len(seen)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        entries = []
        for _ in range(n):
            op = data[at]
            if op == "leaf":
                entries.append(Entry(np.float64(data[at + 1])))
                at += 2
                continue
            left = entries[int(data[at + 1])]
            right = float(data[at + 2]) if op.endswith("n") else entries[int(data[at + 2])]
            entries.append(left + right if op.startswith("add") else left * right)
            at += 3
        last = entries[-1]
        print("%.6f %s %d" % (last.value, last.how, count_behind(last)))
        print(written_out(last))


main()
