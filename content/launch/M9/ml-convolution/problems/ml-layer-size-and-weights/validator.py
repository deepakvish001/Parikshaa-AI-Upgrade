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


t = ints(1, 1, 60)[0]
for _ in range(t):
    v = ints(14, 0, 10000)
    need(all(1 <= x <= 4096 for x in (v[0], v[1], v[12])), "channels and groups from 1 to 4096")
    need(min(v[2:4]) >= 1, "H and W are at least 1")
    need(all(1 <= x <= 100 for x in v[4:8] + v[10:12]), "kernel, stride and dilation from 1 to 100")
    need(max(v[8:10]) <= 100, "pad is at most 100")
    need(v[13] <= 1, "bias is 0 or 1")

need(AT == len(DATA), "extra lines at the end")
