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


n = ints(1, 1, 8000)[0]
for _ in range(n):
    parts = line().split(" ")
    need(len(parts) == 5 and all("." not in w or len(w.split(".")[1]) <= 4 for w in parts), "five numbers with at most 4 decimals")
    eps, m2, m3, lo, hi = map(float, parts)
    need(0 <= eps <= 100 and 0 <= m2 <= 1000 and 0 <= m3 <= 1000, "eps, m2 or m3 out of range")
    need(0.01 <= lo <= hi <= 100, "0.01 <= lo <= hi <= 100")

need(AT == len(DATA), "extra lines at the end")
