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


window, q = ints(2, 1, 10**9)
need(q <= 5 * 10**4, "too many calls")
last, asked = 0, 0
for _ in range(q):
    p = line().split()
    need(len(p) >= 2 and p[0] in ("E", "R"), "bad call")
    need(len(p) == (3 if p[0] == "E" else 2), "bad call length")
    t = int(p[1])
    need(1 <= t <= 10**9 and t >= last, "times must not go down")
    last = t
    if p[0] == "E":
        need(1 <= int(p[2]) <= 10**6, "people out of range")
    else:
        asked += 1
need(asked >= 1, "no R call")

need(AT == len(DATA), "extra lines at the end")
