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


q = ints(1, 1, 3000)[0]
live, over, crashes = set(), set(), 0


def name_ok(x):
    return 1 <= len(x) <= 10 and all("a" <= c <= "z" for c in x)


for _ in range(q):
    w = line().split(" ")
    if w[0] == "add":
        need(len(w) == 4 and w[1].isdigit() and name_ok(w[2]) and w[3].lstrip("-").isdigit(), "a bad add line")
        need(str(int(w[1])) == w[1] and 1 <= int(w[1]) <= 10**6, "bill out of range")
        need(str(int(w[3])) == w[3] and abs(int(w[3])) <= 10**5, "amount out of range")
        need(w[1] not in over, "an old bill comes back")
        live.add(w[1])
    elif w[0] == "done":
        need(len(w) == 2 and w[1] in live, "done for a bill that is not open")
        live.remove(w[1])
        over.add(w[1])
    elif w[0] == "crash":
        need(len(w) == 2 and w[1].isdigit() and 1 <= int(w[1]) <= 100, "keep out of range")
        over |= live
        live = set()
        crashes += 1
    else:
        need(w[0] == "owes" and len(w) == 2 and name_ok(w[1]), "an unknown line")
need(crashes <= 100, "too many crashes")

need(AT == len(DATA), "extra lines at the end")
