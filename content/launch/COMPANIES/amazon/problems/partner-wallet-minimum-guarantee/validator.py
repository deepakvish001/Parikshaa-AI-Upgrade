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


n, q = ints(2, 0, 2 * 10**5)
need(1 <= q <= 5 * 10**4, "bad q")
if n:
    ints(n, 0, 10**6)
for _ in range(q):
    parts = line().split()
    need(len(parts) > 0, "empty command")
    op, rest = parts[0], [int(v) for v in parts[1:]]
    need(op in ("OPEN", "PAY", "CLOSE", "BAL", "BONUS", "FLOOR", "TOTAL"), "unknown command")
    need(len(rest) == {"OPEN": 2, "PAY": 2, "TOTAL": 0}.get(op, 1), "wrong number of values")
    if op in ("OPEN", "PAY", "CLOSE", "BAL"):
        need(1 <= rest[0] <= 2 * 10**5, "bad id")
    if op == "OPEN":
        need(0 <= rest[1] <= 10**6, "bad x")
    if op == "PAY":
        need(rest[1] != 0 and abs(rest[1]) <= 10**9, "bad x")
    if op == "BONUS":
        need(1 <= rest[0] <= 10**5, "bad v")
    if op == "FLOOR":
        need(0 <= rest[0] <= 10**9, "bad f")

need(AT == len(DATA), "extra lines at the end")
