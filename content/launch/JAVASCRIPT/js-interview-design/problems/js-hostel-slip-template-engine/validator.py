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


(k,) = ints(1, 0, 100)
for _ in range(k):
    row = line()
    path, _, value = row.partition(" ")
    need(1 <= len(path) <= 20 and len(value) <= 20, "path or value too long")
(t,) = ints(1, 1, 200)
for _ in range(t):
    row = line()
    need(1 <= len(row) <= 200, "bad template length")
    need(all(32 <= ord(c) <= 126 for c in row), "bad character")

need(AT == len(DATA), "extra lines at the end")
