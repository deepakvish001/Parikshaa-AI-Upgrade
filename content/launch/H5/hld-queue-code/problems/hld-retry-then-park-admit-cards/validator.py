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
s = ints(3, 1, 10**4)
need(s[0] <= s[1] and s[2] <= 20, "first is above cap, or tries out of range")
names, last = set(), 0
for _ in range(q - 1):
    w = line().split(" ")
    need(w[0] in ("add", "take", "ok", "busy", "wrong", "parked", "again"), "an unknown command")
    need(len(w) == (3 if w[0] == "add" else 2) and w[1].isdigit(), "a command and a time; add has a name too")
    need(last <= int(w[1]) <= 10**6, "the time goes back or is too large")
    last = int(w[1])
    if w[0] == "add":
        need(w[2].isalnum() and w[2] not in names, "a card's name is used twice")
        names.add(w[2])

need(AT == len(DATA), "extra lines at the end")
