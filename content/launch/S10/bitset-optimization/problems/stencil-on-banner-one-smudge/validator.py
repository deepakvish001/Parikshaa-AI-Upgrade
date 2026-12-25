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


s = line()
need(1 <= len(s) <= 200000 and s.isalpha() and s.islower(), "bad banner")
m = ints(1, 1, 10**4)[0]
need(m <= len(s), "the stencil is longer than the banner")
total = 0
for _ in range(m):
    h = line()
    need(h.isalpha() and h.islower() and len(set(h)) == len(h), "bad hole")
    total += len(h)
need(total <= 50000, "too many letters in the holes")

need(AT == len(DATA), "extra lines at the end")
