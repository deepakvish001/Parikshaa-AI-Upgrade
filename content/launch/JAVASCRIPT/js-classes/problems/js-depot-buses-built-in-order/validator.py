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
need(q <= 1500, "q is too large")
n = 0
def num(s, lo, hi):
    need(s.isdigit() and lo <= int(s) <= hi, "number out of range")
    return int(s)
def word(s):
    need(s.isalpha() and s.islower() and len(s) <= 6, "bad name")
for _ in range(q):
    w = line().split()
    need(len(w) >= 2, "bad operation")
    if w[0] == "new":
        need(w[1] in ("V", "B", "S") and len(w) == {"V": 3, "B": 4, "S": 5}[w[1]], "bad new")
        word(w[2])
        values = [num(x, 0, 60) for x in w[3:]]
        if all(x > 0 for x in values):
            n += 1
        continue
    num(w[1], 1, n)
    if w[0] in ("start", "tag"):
        need(len(w) == 2, "bad operation")
    elif w[0] == "grow":
        need(len(w) == 3, "bad grow")
        num(w[2], 1, 20)
    else:
        need(w[0] == "rename" and len(w) == 3, "bad operation")
        word(w[2])

need(AT == len(DATA), "extra lines at the end")
