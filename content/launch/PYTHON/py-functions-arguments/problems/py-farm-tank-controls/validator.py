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
made = 0
for _ in range(q):
    w = line().split()
    if w[0] == "new":
        need(len(w) == 3 and 1 <= int(w[1]) <= 1000000 and 0 <= int(w[2]) <= int(w[1]), "bad tank")
        made += 1
    else:
        need(w[0] in ("pour", "draw", "read", "copy") and 1 <= int(w[1]) <= made, "bad command")
        if w[0] in ("pour", "draw"):
            need(len(w) == 3 and 0 <= int(w[2]) <= 1000000, "bad amount")
        else:
            need(len(w) == 2, "extra words")
        made += w[0] == "copy"

need(AT == len(DATA), "extra lines at the end")
