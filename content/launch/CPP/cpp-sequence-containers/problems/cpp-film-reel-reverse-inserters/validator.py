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


(q,) = ints(1, 1)
need(q <= 20000, "q is too large")
frames = 0
shown = 0
for _ in range(q):
    t = line().split()
    need(t and t[0] in ("1", "2", "3", "4"), "bad kind")
    need(len(t) == (2 if t[0] == "4" else 3) and all(x.isdigit() for x in t), "bad line")
    if t[0] == "4":
        need(int(t[1]) >= 1, "bad m")
        shown += int(t[1])
    else:
        need(1 <= int(t[1]) <= 100000 and 1 <= int(t[2]) <= 1000, "bad clip")
        frames += int(t[2])
need(frames <= 1000000 and shown <= 50000, "sum too large")

need(AT == len(DATA), "extra lines at the end")
