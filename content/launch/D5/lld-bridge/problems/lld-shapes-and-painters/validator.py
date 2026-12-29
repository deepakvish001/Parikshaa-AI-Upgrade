import sys

DATA = sys.stdin.read().split("\n")
if DATA and DATA[-1] == "":
    DATA.pop()
AT = 0


def need(ok, message):
    if not ok:
        print(f"line {AT}: {message}", file=sys.stderr)
        sys.exit(1)


def line():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    text = DATA[AT - 1]
    need(text == text.strip() and "  " not in text, "spaces at an end, or two together")
    return text


def ints(count=None, lo=None, hi=None):
    out = []
    for x in line().split(" "):
        need(x.lstrip("-").isdigit() and str(int(x)) == x, f"{x!r} is not a plain integer")
        out.append(int(x))
    need(count is None or len(out) == count, f"expected {count} numbers, found {len(out)}")
    need(lo is None or min(out) >= lo, f"a number is below {lo}")
    need(hi is None or max(out) <= hi, f"a number is above {hi}")
    return out


q = ints(1, 1, 1000)[0]
size = {"text": 1, "code": 0, "stitch": 0, "box": 3, "stairs": 2, "comb": 2, "draw": 0, "grow": 1, "cells": 0}
painters, shapes, asked = set(), set(), 0
for _ in range(q):
    name, *rest = line().split(" ")
    need(name in size and len(rest) == size[name] + 1, "a command and its words")
    key, a = rest[0], rest[1:]
    need(all(c.islower() or c.isdigit() or c in "-_" for c in key) and len(key) <= 12, "a name")
    if name in ("text", "code", "stitch"):
        painters.add(key)
        need(name != "text" or (len(a[0]) == 1 and a[0].isalpha() and a[0].islower()), "the mark is one small letter")
    elif name in ("box", "stairs", "comb"):
        need(a[0] in painters, "unknown painter")
        need(all(x.isdigit() and 1 <= int(x) <= 20 for x in a[1:]), "a side out of range")
        shapes.add(key)
    else:
        need(key in shapes, "unknown shape")
        need(name != "grow" or a[0] in ("2", "3", "4"), "factor")
        asked += 1
need(asked > 0, "no shape is used")

need(AT == len(DATA), "extra lines at the end")
