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
size = {"send": 4, "orders": 2, "spent": 2, "log": 1}
for _ in range(q):
    w = line().split(" ")
    need(w[0] in size and len(w) == size[w[0]], "a command and its words")
    need(w[0] == "log" or w[1] in ("road", "water", "air", "drone"), "way")
    if w[0] == "send":
        need(w[2].isdigit() and int(w[2]) <= 10000, "kg")
        need(w[3].isdigit() and 1 <= int(w[3]) <= 1000, "km")

need(AT == len(DATA), "extra lines at the end")
