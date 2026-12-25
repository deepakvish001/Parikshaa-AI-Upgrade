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


n, cut = ints(2, 1)
need(n <= 2000 and cut <= 8, "n or cut is too large")
for _ in range(n):
    p = line().split(" ")
    need(len(p) == 2, "name and time")
    need(p[0].isalpha() and len(p[0]) <= 15, "bad name")
    w = p[1].split(".")
    need(len(w) <= 2 and all(x.isdigit() for x in w), "bad time")
    need(len(w[0]) <= 5 and (len(w) == 1 or len(w[1]) <= 3), "time out of range")

need(AT == len(DATA), "extra lines at the end")
