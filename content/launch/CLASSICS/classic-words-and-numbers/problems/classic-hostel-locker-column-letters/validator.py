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


q = ints(1, 1, 10**4)[0]
for _ in range(q):
    t = line()
    if t.isdigit():
        need(str(int(t)) == t and 1 <= int(t) <= 10**12, "number out of range")
    else:
        need(t != "" and len(t) <= 13 and all("A" <= c <= "Z" for c in t), "not a name")
        v = 0
        for c in t:
            v = v * 26 + ord(c) - 64
        need(v <= 10**12, "name too large")

need(AT == len(DATA), "extra lines at the end")
