import sys
import numpy as np


def spans(tags):
    out, kind, first = set(), None, 0
    for i, tag in enumerate(tags + ["O"]):
        if kind is not None and tag != "I-" + kind:
            out.add((kind, first, i - 1))
            kind = None
        if kind is None and tag != "O":
            kind, first = tag[2:], i
    return out


def span_report(true_tags, found_tags, types):
    place = {name: i for i, name in enumerate(types)}
    count = np.zeros((3, len(types)))
    for x, y in zip(true_tags, found_tags):
        true, found = spans(x), spans(y)
        for row, group in enumerate((true & found, found, true)):
            for span in group:
                count[row, place[span[0]]] += 1
    right, found, true = count
    here = found + true > 0
    each = np.where(here, 2 * right / np.maximum(found + true, 1), -1.0)
    if not here.any():
        return list(each) + [1.0] * 4
    c, m, g = count.sum(axis=1)
    macro = np.maximum(each, 0).mean()
    return list(each) + [c / max(m, 1), c / max(g, 1), 2 * c / (m + g), macro]


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        s, k = map(int, rows[at].split())
        types = rows[at + 1].split()
        at += 2
        true_tags = [rows[at + 2 * i].split() for i in range(s)]
        found_tags = [rows[at + 2 * i + 1].split() for i in range(s)]
        at += 2 * s
        print(" ".join("%.6f" % v for v in span_report(true_tags, found_tags, types)))


main()
