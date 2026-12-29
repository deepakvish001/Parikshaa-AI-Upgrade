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
top = {"set": (100000, 10000), "drop": (100000,), "fee": (100000,), "heaviest": (10000,), "table": ()}
asked = 0
for _ in range(q):
    what, *a = line().split(" ")
    if what == "card":
        need(len(a) == 1 and 1 <= len(a[0]) <= 10 and all("a" <= c <= "z" for c in a[0]), "a card name")
        continue
    need(what in top and len(a) == len(top[what]), "a command and its numbers")
    for x, hi in zip(a, top[what]):
        need(x.isdigit() and 1 <= int(x) <= hi, "a number out of range")
    asked += what != "set"
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
