import json
import re
import sys

U = object()


def read(t):
    t = t.strip()
    return U if t == "undefined" else json.loads(t)


def kind(v):
    if v is U:
        return "u"
    if v is None:
        return "n"
    if isinstance(v, bool):
        return "b"
    if isinstance(v, str):
        return "s"
    return "d"


def as_number(s):
    s = s.strip(" ")
    if s == "":
        return 0.0
    if re.fullmatch(r"-?([0-9]+(\.[0-9]*)?|\.[0-9]+)", s):
        return float(s)
    return None


def loose(a, b):
    x, y = kind(a), kind(b)
    if x == y:
        return x in "un" or a == b
    if x in "un" or y in "un":
        return x in "un" and y in "un"
    if x == "b":
        return loose(1 if a else 0, b)
    if y == "b":
        return loose(a, 1 if b else 0)
    if x == "s":
        a = as_number(a)
    else:
        b = as_number(b)
    return a is not None and b is not None and a == b


def main():
    lines = sys.stdin.read().split("\n")
    for i in range(int(lines[0])):
        a, b = read(lines[1 + 2 * i]), read(lines[2 + 2 * i])
        if kind(a) == kind(b) and (kind(a) in "un" or a == b):
            print("same")
        elif loose(a, b):
            print("loose")
        else:
            print("different")


main()
