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


q, = ints(1, 1)
need(q <= 3000, "q is too large")
words = {"insert": 3, "type": 3, "delete": 2, "save": 1, "load": 2, "show": 2}
saves = 0
for _ in range(q):
    p = line().split()
    need(len(p) >= 1 and p[0] in words and len(p) == words[p[0]], "bad command")
    saves += p[0] == "save"
    if len(p) > 1:
        need(1 <= int(p[1]) <= 3001, "bad number")
    if len(p) > 2:
        need(len(p[2]) <= 20 and p[2].isalpha() and p[2].islower(), "bad word")
need(saves <= 50, "too many saves")

need(AT == len(DATA), "extra lines at the end")
