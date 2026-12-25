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


import re
q = ints(1, 1)[0]
need(q <= 45000, "q is too large")
ok = re.compile("[a-z0-9]{1,6}$")
for _ in range(q):
    w = line().split()
    need(w and w[0] in ("p", "v", "g"), "bad command")
    need(len(w) == {"p": 4, "v": 3, "g": 2}[w[0]], "bad length")
    need(ok.match(w[1]), "bad name")
    if w[0] == "p":
        need(w[2] in ("in", "out") and (w[3] == "-" or ok.match(w[3])), "bad entry")
    if w[0] == "v":
        need(w[2] == "-" or ok.match(w[2]), "bad driver")

need(AT == len(DATA), "extra lines at the end")
