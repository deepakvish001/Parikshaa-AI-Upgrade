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


q = ints(1, 1, 30000)[0]
total = 0
for _ in range(q):
    op = ints()
    if op[0] == 1:
        need(len(op) == 4, "a packet needs p c s")
        need(0 <= op[1] <= total and 1 <= op[2] <= 10**9 and 1 <= op[3] <= 10**9, "bad packet")
        total += op[2]
    else:
        need(op[0] == 2 and len(op) == 3, "bad event")
        need(1 <= op[1] <= op[2] <= total, "bad removal")
        total -= op[2] - op[1] + 1

need(AT == len(DATA), "extra lines at the end")
