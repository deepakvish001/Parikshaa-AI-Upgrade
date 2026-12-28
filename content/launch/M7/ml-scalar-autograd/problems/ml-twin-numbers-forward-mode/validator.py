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


import math


def read_tape(n, k):
    val = []
    for at in range(k):
        parts = line().split()
        need(len(parts) >= 2, "an operation and its numbers")
        op, rest = parts[0], parts[1:]
        need(op in ("leaf", "add", "mul", "pow", "tanh", "exp"), "a known operation")
        need(op == "leaf" or at >= n, "the first n nodes are leaves")
        need(len(rest) == (2 if op in ("add", "mul", "pow") else 1), "the right count of numbers")
        if op == "leaf":
            v = float(rest[0])
            need(abs(v) <= 10, "a leaf from -10 to 10")
        else:
            need(all(r.isdigit() for r in rest), "whole numbers")
            i, j = int(rest[0]), int(rest[-1])
            need(i < at and (op == "pow" and j <= 4 or j < at), "earlier nodes only, a power at most 4")
            x = val[i]
            v = {"add": lambda: x + val[j], "mul": lambda: x * val[j], "pow": lambda: x ** j, "tanh": lambda: math.tanh(x), "exp": lambda: math.exp(min(x, 50))}[op]()
        need(abs(v) <= 1000, "no value beyond 1000")
        val.append(v)


t = ints(1, 1, 40)[0]
size = table = work = 0
for _ in range(t):
    n, m, k = ints(3, 1, 20000)
    need(n <= k, "n is at most k")
    size += k
    table += n * m
    work += min(n, m) * k
    need(size <= 10000 and table <= 20000 and work <= 200000, "the sums are in their limits")
    read_tape(n, k)
    ints(m, 0, k - 1)

need(AT == len(DATA), "extra lines at the end")
