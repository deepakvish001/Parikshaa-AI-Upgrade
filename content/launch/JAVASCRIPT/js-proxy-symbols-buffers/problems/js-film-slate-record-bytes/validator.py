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
need(n <= 100 and q <= 3000, "n or q is too large")
held = False
for _ in range(q):
    p = line().split()
    op = p[0]
    if op == "SET":
        need(len(p) == 4 and 0 <= int(p[1]) < n and p[2].isalpha() and abs(int(p[3])) <= 10**10, "bad SET")
    elif op == "POKE":
        need(0 <= int(p[1]) < 8 * n and 0 <= int(p[2]) <= 255, "bad POKE")
    elif op in ("SHOW", "BYTES", "HOLD"):
        need(0 <= int(p[1]) < n, "no such slot")
        held = held or op == "HOLD"
    else:
        need(op == "LIST" or (op == "HELD" and held), "unknown command")

need(AT == len(DATA), "extra lines at the end")
