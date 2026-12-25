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


n, q = ints(2, 1, 5000)
need(n <= 200, "n")
size = {"mark": 3, "unmark": 3, "flip": 2, "days": 2, "both": 3, "nobody": 1, "full": 2, "show": 2}
for _ in range(q):
    t = line().split()
    need(t[0] in size and len(t) == size[t[0]], "command")
    if len(t) > 1: need(1 <= int(t[1]) <= n, "student")
    if t[0] in ("mark", "unmark"): need(1 <= int(t[2]) <= 60, "day")
    if t[0] == "both": need(1 <= int(t[2]) <= n, "student")

need(AT == len(DATA), "extra lines at the end")
