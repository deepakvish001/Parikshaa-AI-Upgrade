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


q = ints(1, 2, 2001)[0]
s = ints(2, 1, 1000)
need(s[0] <= 20, "too many replicas")
last, writes = 0, 0
for _ in range(q - 1):
    w = line().split(" ")
    need(w[0] in ("write", "report", "read"), "write, report or read")
    need(len(w) == (4 if w[0] == "report" else 3) and w[1].isdigit(), "wrong number of words")
    need(last <= int(w[1]) <= 10**6, "the time goes back or is too large")
    last = int(w[1])
    if w[0] == "report":
        need(w[2].isdigit() and 1 <= int(w[2]) <= s[0], "no such replica")
        need(w[3].isdigit() and int(w[3]) <= writes, "an entry that is not written yet")
    else:
        need(w[2].isalnum(), "a shop's name")
        writes += w[0] == "write"

need(AT == len(DATA), "extra lines at the end")
