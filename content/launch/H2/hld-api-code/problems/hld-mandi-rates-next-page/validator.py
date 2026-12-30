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
ints(1, 1, 50)
used, live, opened = set(), set(), set()
for _ in range(q - 1):
    w = line().split(" ")
    if w[0] == "add":
        need(len(w) == 3 and w[1].isdigit() and w[2].isdigit(), "add, an id and a price")
        need(1 <= int(w[1]) <= 10**6 and 1 <= int(w[2]) <= 10**6, "id or price out of range")
        need(int(w[1]) not in used, "an id is used twice")
        used.add(int(w[1]))
        live.add(int(w[1]))
    elif w[0] == "del":
        need(len(w) == 2 and w[1].isdigit() and int(w[1]) in live, "a deleted row must be in the table")
        live.remove(int(w[1]))
    else:
        need(len(w) == 2 and w[0] in ("first", "next") and w[1].isalpha(), "first or next and a reader")
        need(w[0] == "first" or w[1] in opened, "next before first")
        opened.add(w[1])

need(AT == len(DATA), "extra lines at the end")
