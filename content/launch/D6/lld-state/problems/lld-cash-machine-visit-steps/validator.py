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
size = {"card": 4, "machine": 3, "fill": 3, "insert": 3, "pin": 3, "amount": 3, "cancel": 2, "state": 2, "calls": 1}
made, asked = set(), 0
for _ in range(q):
    p = line().split(" ")
    need(p[0] in size and len(p) == size[p[0]], "a command and its words")
    need(len(p) == 1 or (1 <= len(p[1]) <= 10 and p[1].isalnum() and p[1] == p[1].lower()), "a name")
    need(p[0] == "insert" or all(x.isdigit() for x in p[2:]), "whole numbers")
    if p[0] == "card":
        need(1000 <= int(p[2]) <= 9999 and int(p[3]) <= 1000000, "pin or balance")
        continue
    if p[0] == "machine":
        need(int(p[2]) <= 100000 and int(p[2]) % 100 == 0, "cash")
        made.add(p[1])
        continue
    asked += 1
    if p[0] == "calls":
        continue
    need(p[1] in made, "a machine that was put up")
    if p[0] == "fill":
        need(100 <= int(p[2]) <= 100000 and int(p[2]) % 100 == 0, "the amount to fill")
    elif p[0] == "insert":
        need(1 <= len(p[2]) <= 10 and p[2].isalnum() and p[2] == p[2].lower(), "a card")
    elif p[0] == "pin":
        need(1000 <= int(p[2]) <= 9999, "code")
    elif p[0] == "amount":
        need(1 <= int(p[2]) <= 100000, "rupees")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
