import sys
from itertools import groupby


def kind(c):
    if c in "0123456789":
        return "d"
    if c == " ":
        return "s"
    return "o"


def tidy(line):
    out = []
    hidden = 0
    for k, group in groupby(line, kind):
        run = "".join(group)
        if k == "d" and len(run) == 10:
            run = "X" * 8 + run[8:]
            hidden += 1
        elif k == "s":
            run = " "
        out.append(run)
    return "".join(out), hidden


data = sys.stdin.read().split("\n")
for i in range(int(data[0])):
    new, hidden = tidy(data[1 + i])
    print(f"{hidden} [{new}]")
