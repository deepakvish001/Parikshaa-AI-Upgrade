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
s = ints(2, 1, 10**6)
need(s[0] <= 1000, "size out of range")
for _ in range(q - 1):
    w = line().split(" ")
    need(len(w) >= 2 and w[1].isalnum() and len(w[1]) <= 10, "a command and a desk")
    if w[0] in ("take", "crash"):
        need(len(w) == 2, "a command and a desk")
    elif w[0] == "cut":
        need(len(w) == 3 and w[2] in ("before", "after"), "before or after")
    else:
        need(w[0] == "race" and 3 <= len(w) <= 7, "race with one to five numbers")
        need(all(x.isdigit() and 1 <= int(x) <= 1000 for x in w[2:]), "race numbers out of range")

need(AT == len(DATA), "extra lines at the end")
