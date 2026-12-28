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


t = ints(1, 1, 60)[0]
total = asked = 0
for _ in range(t):
    c, d, ops = ints(3, 1, 12000)
    need(c <= 100 and d <= 16, "c at most 100, d at most 16")
    total += ops
    for _ in range(c):
        ints(d, -99, 99)
    here = 0
    for _ in range(ops):
        op, *rest = line().split()
        rest = [int(v) for v in rest]
        need(op in ("A", "D", "S", "R"), "an operation is A, D, S or R")
        need(len(rest) == {"A": 1 + d, "D": 1, "S": 2 + d, "R": 2 + d}[op], "wrong count of numbers in an operation")
        if op in "AD":
            need(1 <= rest[0] <= 10 ** 9, "a saree number from 1 to 10^9")
            body = rest[1:]
        else:
            here += 1
            need(1 <= rest[0] <= 100 and 1 <= rest[1] <= c, "k from 1 to 100, probe from 1 to c")
            body = rest[2:]
        need(all(abs(v) <= 99 for v in body), "a coordinate from -99 to 99")
    need(here >= 1, "at least one S or R in a case")
    asked += here
need(total <= 12000 and asked <= 2000, "too many operations")

need(AT == len(DATA), "extra lines at the end")
