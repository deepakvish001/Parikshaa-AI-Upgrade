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


k, = ints(1, 1, 5000)
w = line().split()
need(1 <= len(w) <= 4000, "too many words")
depth = 0
i = 0
while i < len(w):
    if w[i] == "(":
        need(i + 1 < len(w) and w[i + 1].isalpha() and w[i + 1].islower() and len(w[i + 1]) <= 8, "bad name")
        need(depth > 0 or i == 0, "one outer group")
        depth += 1
        need(depth <= 200, "too deep")
        i += 2
        continue
    need(depth > 0, "outside the group")
    if w[i] == ")":
        depth -= 1
    else:
        need(w[i] in "0123456" and len(w[i]) == 1, "bad runs")
    i += 1
need(depth == 0, "not closed")

need(AT == len(DATA), "extra lines at the end")
