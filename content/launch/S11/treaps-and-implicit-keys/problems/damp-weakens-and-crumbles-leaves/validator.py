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


n, q = ints(2, 1)
need(n <= 60000 and q <= 30000, "n or q too large")
ints(n, 1, 10**6)
asked = 0
for _ in range(q):
    op = ints()
    need(op[0] in (1, 2, 3, 4) and len(op) == {1: 4, 2: 4, 3: 3, 4: 3}[op[0]], "bad event")
    if op[0] != 3:
        need(1 <= op[1] <= op[2] <= 10**5, "bad stretch")
    if op[0] == 1:
        need(1 <= op[3] <= 10**6, "bad x")
    if op[0] == 2:
        need(0 <= op[3] <= 10**5, "bad p")
    if op[0] == 3:
        need(0 <= op[1] <= 10**5 and 1 <= op[2] <= 10**6, "bad new leaf")
    asked += op[0] in (1, 4)
need(asked > 0, "no question")

need(AT == len(DATA), "extra lines at the end")
