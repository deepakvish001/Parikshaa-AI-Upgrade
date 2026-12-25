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


n, m = ints(2, 0, 60000)
need(1 <= n <= 50000, "n out of range")
now = line().strip()
need(len(now) == n and set(now) <= {"0", "1"}, "bad setting")
for _ in range(m):
    u, v = ints(2, -n, n)
    need(u != 0 and v != 0, "a wish is never 0")
    need((u > 0) == (now[abs(u) - 1] == "1") or (v > 0) == (now[abs(v) - 1] == "1"), "the current setting breaks a rule")

need(AT == len(DATA), "extra lines at the end")
