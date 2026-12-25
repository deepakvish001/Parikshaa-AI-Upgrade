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
need(n <= 1000 and q <= 40000, "n or q is too large")
ints(n, 1, 1000)
made = 0
reads = 0
for _ in range(q):
    p = line().split()
    need(p and all(x.isdigit() for x in p), "bad command")
    v = [int(x) for x in p]
    if v[0] == 4:
        need(len(v) == 3 and 1 <= v[1] <= v[2] <= n, "bad batch")
        made += v[2] - v[1] + 1
    else:
        need(len(v) == 2 and v[0] in (1, 2, 3), "bad command")
        if v[0] == 3:
            need(1 <= v[1] <= made, "no such cue")
            reads += 1
        else:
            need(1 <= v[1] <= n, "no such scene")
            made += v[0] == 1
    need(made <= 40000, "too many cues")
need(reads >= 1, "no read")

need(AT == len(DATA), "extra lines at the end")
