import sys
import numpy as np


def settle_or_stop(n, tape):
    pass  # return ("stale", k, i) or the list of the leaves' slopes


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        n, m = [int(v) for v in rows[at].split()]
        tape = []
        for r in range(at + 1, at + 1 + m):
            word, *rest = rows[r].split()
            if word == "leaf":
                tape.append((word, np.array(rest, dtype=np.float64)))
            elif word == "nudge":
                tape.append((word, int(rest[0]), float(rest[1])))
            else:
                tape.append((word,) + tuple(int(v) for v in rest))
        at += m + 1
        out = settle_or_stop(n, tape)
        if isinstance(out, tuple):
            print(*out)
        else:
            for slope in out:
                print(" ".join("%.6f" % (v + 0.0) for v in slope))


main()
