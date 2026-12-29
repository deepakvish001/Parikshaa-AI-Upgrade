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
size = {"new": 0, "names": 0, "grade": 1, "atleast": 2, "between": 3}
asked = 0
for _ in range(q):
    command, *a = line().split(" ")
    need(command in size and len(a) == size[command], "a command and its words")
    if command in ("atleast", "between"):
        need(a[0].isalpha() and a[0].isascii() and a[0].islower() and len(a[0]) <= 10, "a name")
        a = a[1:]
    need(all(x.isdigit() and str(int(x)) == x and int(x) <= 100 for x in a), "marks from 0 to 100")
    need(command != "between" or int(a[0]) <= int(a[1]), "low above high")
    asked += command in ("grade", "names")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
