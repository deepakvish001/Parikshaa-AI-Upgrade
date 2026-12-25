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


need(line().islower(), "bad name")
w = line().split()
size = int(w[0])
need(size == len(w) - 1 and size <= 50, "bad innings")
w = line().split()
need(int(w[0]) == len(w) - 1 <= 8, "bad kit")
q = int(line())
need(1 <= q <= 500, "q is out of range")
sizes = [size]
for _ in range(q):
    w = line().split()
    p = int(w[1])
    need(0 <= p < len(sizes), "no such player")
    if w[0] == "copy":
        sizes.append(sizes[p])
    elif w[0] == "bat":
        sizes[p] += 1
    elif w[0] == "fix":
        need(0 <= int(w[2]) < sizes[p], "no such innings")
    else:
        need(w[0] in ("gear", "drop", "call", "show"), "bad request")

need(AT == len(DATA), "extra lines at the end")
