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
okay = lambda s: 1 <= len(s) <= 12 and all(c.islower() or c.isdigit() or c in "_-" for c in s) and s.isascii()
number = lambda s, lo, hi: s.isdigit() and lo <= int(s) <= hi
size = {"new": 3, "sub": 2, "pub": 2, "poll": 3, "ack": 3, "fail": 4, "pending": 2}
clock, others = 0, 0
for i in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name] and all(okay(x) for x in a), "a command and its words")
    need(i > 0 or name == "new", "the first command is new")
    if name == "new":
        need(number(a[0], 1, 10) and a[1] in ("same", "double") and number(a[2], 1, 1000), "the numbers of new")
        clock = 0
        continue
    others += 1
    if name in ("ack", "fail"):
        need(number(a[2], 1, 2000), "the id")
    if name in ("poll", "fail"):
        need(number(a[-1], clock, 10**9), "the time goes back or is too large")
        clock = int(a[-1])
need(others > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
