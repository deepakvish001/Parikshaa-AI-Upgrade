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


t = ints(1, 1, 60)[0]
total = 0
abc = set("abcdefghijklmnopqrstuvwxyz")
for _ in range(t):
    v, miss = ints(2, -40000, 5000)
    need(1 <= v and miss <= -1, "v is at least 1 and miss at most -1")
    pieces = line().split()
    need(len(pieces) == v and len(set(pieces)) == v, "v different pieces")
    need(all(1 <= len(p) <= 12 and set(p) <= abc for p in pieces), "a piece has 1 to 12 letters")
    ints(v, -20000, 0)
    name = line().split()
    need(len(name) == 1 and set(name[0]) <= abc, "one name of small letters")
    total += len(name[0])
need(total <= 60000, "the names have at most 60000 letters")

need(AT == len(DATA), "extra lines at the end")
