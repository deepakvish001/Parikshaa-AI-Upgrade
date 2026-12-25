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
need(q <= 100000, "q is too large")
prints = 0
for _ in range(q):
    w = line().split()
    size = {"add": 3, "offer": 4, "due": 2, "close": 2, "more": 3}
    need(w[0] in size and len(w) == size[w[0]] and 1 <= int(w[1]) <= 50, "bad command")
    if w[0] == "add":
        need(1 <= int(w[2]) <= 1000, "bad price")
    else:
        prints += 1
    if w[0] == "offer":
        need(w[2].isalpha() and w[2].islower() and len(w[2]) <= 10 and 0 <= int(w[3]) <= 100, "bad offer")
    if w[0] == "more":
        need(1 <= int(w[2]) <= 50, "bad table")
need(prints > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
