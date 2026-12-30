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
need(s[0] <= 500, "size out of range")
last, seen = 0, set()
for _ in range(q - 1):
    w = line().split(" ")
    need(w[0] in ("add", "take") and len(w) == (4 if w[0] == "add" else 2) and w[1].isdigit(), "add or take")
    need(last <= int(w[1]) <= 10**6, "the time goes back or is too large")
    last = int(w[1])
    if w[0] == "add":
        need(w[2].isalnum() and w[2] not in seen, "a name is used twice")
        need(w[3] in ("1", "2", "3", "4", "5"), "level out of range")
        seen.add(w[2])

need(AT == len(DATA), "extra lines at the end")
