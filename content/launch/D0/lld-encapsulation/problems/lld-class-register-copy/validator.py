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
size = {"new": 0, "names": 0, "cut": 0, "mine": 0, "add": 1, "remove": 1, "roll": 1, "write": 1}
seen, asked = set(), 0
for _ in range(q):
    name, *rest = line().split(" ")
    need(name in size and len(rest) == size[name], "a command and its parts")
    for who in rest:
        need(1 <= len(who) <= 12 and all("a" <= c <= "z" for c in who), "a name")
        seen.add(who)
    asked += name not in ("new", "write", "cut")
need(len(seen) <= 40, "too many names")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
