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
last = ""
for _ in range(q):
    w = line().split()
    last = w[0]
    if w[0] == "add":
        need(len(w) in (4, 6, 8), "add")
        need(0 <= int(w[2]) <= 1000 and 0 <= int(w[3]) <= 9, "add values")
        if len(w) == 8:
            need(w[4] == "spawn" and 0 <= int(w[6]) <= 1000 and 0 <= int(w[7]) <= 9, "spawn")
        if len(w) == 6:
            need(w[4] == "kill", "kill")
    elif w[0] == "cancel":
        need(len(w) == 2, "cancel")
    else:
        need(w[0] == "run" and len(w) == 2 and 0 <= int(w[1]) <= 1000, "run")
need(last == "run", "last is run")

need(AT == len(DATA), "extra lines at the end")
