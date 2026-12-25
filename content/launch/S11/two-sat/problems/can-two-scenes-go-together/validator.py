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


n, m, q = ints(3, 0, 4 * 10**4)
need(1 <= n <= 2000 and m <= 6000 and q >= 1, "sizes are out of range")
for _ in range(m + q):
    t = line().split()
    need(len(t) == 4 and t[1] in ("I", "O") and t[3] in ("I", "O"), "bad line")
    need(t[0].isdigit() and t[2].isdigit() and 1 <= int(t[0]) <= n and 1 <= int(t[2]) <= n, "bad scene")

need(AT == len(DATA), "extra lines at the end")
