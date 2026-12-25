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


n, m, q = ints(3, 0, 40000)
need(n >= 1 and q >= 1 and m <= n, "n, m or q out of range")
s = line().strip()
need(len(s) == n and set(s) <= {"0", "1"}, "bad row")
a = ints(m, 1, n) if m else []
if not m:
    need(line().strip() == "", "the line of departures must be empty")
need(len(set(a)) == m and all(s[v - 1] == "1" for v in a), "a departure is not from a taken stand or repeats")
for _ in range(q):
    ints(2, 1, n)

need(AT == len(DATA), "extra lines at the end")
