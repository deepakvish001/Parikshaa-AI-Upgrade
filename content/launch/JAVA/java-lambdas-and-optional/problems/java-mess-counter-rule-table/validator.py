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


q = ints(1, 1, 2000)[0]
for _ in range(q):
    t = line().split(" ")
    if t[0] == "eat":
        need(len(t) == 2 and t[1].isdigit() and 1 <= int(t[1]) <= 100000, "bad roll")
    else:
        need(len(t) == 4 and t[0] == "calc" and t[1] in ("add", "most", "least", "gap"), "bad calc line")
        for x in t[2:]:
            need(x.lstrip("-").isdigit() and abs(int(x)) <= 1000000000, "a number is out of range")

need(AT == len(DATA), "extra lines at the end")
