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
size = {"add": 2, "next": 1, "waiting": 1, "home": 1, "same": 2, "share": 2, "floors": 0, "made": 0}
asked = 0
for _ in range(q):
    name, *rest = line().split(" ")
    need(name in size and len(rest) == size[name], "a command and its words")
    if name == "add":
        paper = rest.pop()
        need(1 <= len(paper) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_" for c in paper), "a paper")
    need(all(x.isdigit() and int(x) <= 40 for x in rest), "a floor")
    asked += name != "add"
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
