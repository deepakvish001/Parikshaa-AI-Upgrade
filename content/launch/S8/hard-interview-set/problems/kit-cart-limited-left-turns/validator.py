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


R, C, K = ints(3, 0, 150)
need(R >= 1 and C >= 1 and K <= 5, "bad size")
rows = [line() for _ in range(R)]
need(all(len(row) == C and all(ch in ".#ST" for ch in row) for row in rows), "bad row")
need(sum(row.count("S") for row in rows) == 1 and sum(row.count("T") for row in rows) == 1, "one S and one T")

need(AT == len(DATA), "extra lines at the end")
