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


s, room, q = ints(3, 1, 60)
need(s <= 5 and room <= 4, "s or room")
for _ in range(s):
    a = line().split(" ")
    need(len(a) == 2 and a[0] in ("add", "times", "limit", "crash") and a[1].isdigit() and str(int(a[1])) == a[1], "a stage")
    need(1 <= int(a[1]) <= (5 if a[0] == "times" else 1000), "the number of a stage")
streams = 0
for _ in range(q):
    kind, *a = line().split(" ")
    need(kind in ("run", "stream") and all(x.isdigit() and str(int(x)) == x and int(x) <= 1000 for x in a), "a command")
    need(len(a) <= 40, "too many numbers")
    if kind == "stream":
        streams += 1
        need(len(a) == 1 and int(a[0]) >= 1, "the length of a stream")
need(streams <= 5, "too many streams")

need(AT == len(DATA), "extra lines at the end")
