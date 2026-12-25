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


def raw():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    return DATA[AT - 1]
k, n = ints(2, 0)
need(k <= 200 and 1 <= n <= 500, "k or n is out of range")
seen = set()
for _ in range(k):
    name, sep, value = raw().partition("=")
    need(sep == "=" and 1 <= len(name) <= 10 and name.islower() and name.isalpha() and len(value) <= 30, "bad value line")
    need(name not in seen, "a name is repeated")
    seen.add(name)
for _ in range(n):
    need(len(raw()) <= 120, "a template line is too long")

need(AT == len(DATA), "extra lines at the end")
