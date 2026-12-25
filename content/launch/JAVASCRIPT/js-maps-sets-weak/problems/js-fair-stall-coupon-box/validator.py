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


q = ints(1, 1, 20000)[0]
made = 0
for _ in range(q):
    w = line().split()
    if w[0] == "new":
        need(len(w) == 2 and len(w[1]) <= 10, "bad name")
        made += 1
        continue
    need(len(w) >= 2 and 1 <= int(w[1]) <= made, "bad stall number")
    if w[0] == "copy":
        need(len(w) == 2, "bad copy")
        made += 1
    elif w[0] == "rename":
        need(len(w) == 3 and len(w[2]) <= 10, "bad rename")
    elif w[0] == "give":
        need(len(w) == 3 and 1 <= int(w[2]) <= 1000, "bad give")
    else:
        need(w[0] == "ask" and len(w) == 2, "bad operation")

need(AT == len(DATA), "extra lines at the end")
