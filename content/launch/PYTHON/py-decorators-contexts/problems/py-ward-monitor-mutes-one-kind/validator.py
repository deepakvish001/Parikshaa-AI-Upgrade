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
need(q <= 3000, "too many checks")
total = 0
for _ in range(q):
    p = line().split()
    need(len(p) >= 2 and p[0] in ("glitch", "wire", "battery", "alarm"), "bad watch")
    k = int(p[1])
    need(len(p) == 2 + k and 0 <= k <= 50, "bad count")
    total += k
    need(all(e in ("ok", "glitch", "wire", "battery", "alarm") for e in p[2:]), "bad event")
need(total <= 30000, "too many events")

need(AT == len(DATA), "extra lines at the end")
