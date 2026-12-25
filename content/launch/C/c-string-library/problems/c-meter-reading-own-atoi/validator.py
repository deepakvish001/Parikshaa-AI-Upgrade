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


(q,) = ints(1, 1)
need(q <= 20000, "q is too large")
total = 0
for _ in range(q):
    lo, hi = ints(2, -9223372036854775808, 9223372036854775807)
    need(lo <= hi, "lo is above hi")
    need(AT < len(DATA), "a line is missing")
    s = DATA[AT]
    AT += 1
    need(len(s) >= 2 and s[0] == "<" and s[-1] == ">", "a text must be between < and >")
    need(all(32 <= ord(c) < 127 and c not in "<>" for c in s[1:-1]), "bad character")
    total += len(s) - 2
need(total <= 400000, "the texts are too long")

need(AT == len(DATA), "extra lines at the end")
