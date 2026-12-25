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


q = ints(1, 1, 1000)[0]
made = 0
shows = 0
printed = 0
def word(s):
    return s.isalpha() and s.islower() and len(s) <= 8
def who(s):
    need(1 <= int(s) <= made, "diner")
for _ in range(q):
    w = line().split()
    if w[0] == "new":
        need(len(w) == 2 and word(w[1]), "new")
        made += 1
    elif w[0] == "plan":
        need(len(w) == 3 and word(w[1]) and w[2] in ("veg", "egg", "jain"), "plan")
        made += 1
    elif w[0] == "past":
        need(word(w[1]) and 0 <= int(w[2]) <= 10 and len(w) == 3 + int(w[2]), "past")
        need(all(1 <= int(v) <= 100 for v in w[3:]), "price")
        made += 1
    elif w[0] == "add":
        who(w[1])
        need(1 <= int(w[2]) <= 100, "price")
    elif w[0] == "copy":
        who(w[1])
        made += 1
    elif w[0] == "show":
        who(w[1])
        shows += 1
        printed += 1
    else:
        need(w[0] == "same" and len(w) == 3, "kind")
        who(w[1])
        who(w[2])
        printed += 1
need(shows <= 100 and printed >= 1, "output")

need(AT == len(DATA), "extra lines at the end")
