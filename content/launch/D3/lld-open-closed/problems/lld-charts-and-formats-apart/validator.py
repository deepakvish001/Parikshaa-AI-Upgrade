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
size = {"bar": 2, "share": 2, "running": 2, "row": 3, "line": 1, "csv": 1, "tag": 1, "peak": 1, "export": 2, "all": 1}
have = {}
printed = 0
for _ in range(q):
    command, *a = line().split(" ")
    need(command in size and len(a) == size[command], "a command and its words")
    if command == "row":
        x = a.pop()
        need(x.isdigit() and str(int(x)) == x and int(x) <= 1000000, "a value out of range")
        need(a[0] in have, "a row for a chart that is not there")
        have[a[0]] += 1
        need(have[a[0]] <= 50, "more than 50 rows")
    need(all(1 <= len(w) <= 10 and w.isascii() and w.isalpha() and w.islower() for w in a), "a name")
    if command in ("bar", "share", "running"):
        have.setdefault(a[0], 0)
    printed += command != "row"
need(printed > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
