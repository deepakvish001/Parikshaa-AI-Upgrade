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


q = ints(1, 1)[0]
need(q <= 2000, "q is too large")
def word(w):
    need(w.isalpha() and w.islower() and len(w) <= 10, "bad word")
for _ in range(q):
    p = line().split()
    if p[0] == "add":
        if p[1] in ("book", "comic"):
            word(p[2])
            need(1 <= int(p[3]) <= 1000, "bad pages")
        elif p[1] == "note":
            word(p[2])
        elif p[1] == "num":
            need(abs(int(p[2])) <= 1000000000, "bad token")
        else:
            need(p[1] == "null", "bad kind")
    else:
        need(p[0] in ("all", "get") and p[1] in ("B", "C", "W", "I"), "bad operation")
        if p[0] == "get":
            need(1 <= int(p[2]) <= 2000, "bad place")

need(AT == len(DATA), "extra lines at the end")
