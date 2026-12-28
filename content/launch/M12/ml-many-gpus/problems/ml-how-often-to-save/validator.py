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


q = ints(1, 1, 10000)[0]
for _ in range(q):
    row = [float(x) for x in line().split()]
    need(len(row) == 4, "four numbers for a job")
    work, fail, save, restart = row
    need(0.01 <= work <= 100000 and 0.1 <= fail <= 100000, "work and fail in range")
    need(0.001 <= save <= 3 * fail and 0 <= restart <= 1000, "save and restart in range")

need(AT == len(DATA), "extra lines at the end")
