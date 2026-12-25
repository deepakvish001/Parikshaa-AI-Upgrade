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


q = ints(1, 1, 200)[0]
made = set()
names = set()
for _ in range(q):
    w = line().split()
    if w[0] == "list":
        k = int(w[2])
        need(0 <= k <= 100 and len(w) == 3 + k, "bad list")
        made.add(w[1])
        new = w[3:]
    elif w[0] == "add":
        need(len(w) == 3 and w[1] in made, "bad add")
        new = w[2:]
    elif w[0] == "show":
        need(len(w) == 2 and w[1] in made, "bad show")
        new = []
    else:
        need(w[0] in ("any", "both", "only") and len(w) == 4 and w[2] in made and w[3] in made, "bad operation")
        made.add(w[1])
        new = []
    need(len(w[1]) == 1 and w[1].islower() and all(len(n) <= 12 for n in new), "bad name")
    names.update(new)
need(len(names) <= 300, "too many names")

need(AT == len(DATA), "extra lines at the end")
