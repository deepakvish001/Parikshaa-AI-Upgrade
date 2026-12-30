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


q = ints(1, 2, 1501)[0]
base, grow = ints(2, 1, 100)
need(2 <= grow <= 10, "grow out of range")
total = 0
for _ in range(q - 1):
    w = line().split(" ")
    if w[0] == "show":
        need(len(w) == 1, "a word too many")
        continue
    need(w[0] == "flush" and len(w) > 1, "flush with entries, or show")
    last = 0
    for e in w[1:]:
        room, eq, name = e.partition("=")
        need(eq == "=" and room.isdigit() and str(int(room)) == room and last < int(room) <= 10**6, "rooms not sorted or out of range")
        need(name == "-" or (1 <= len(name) <= 8 and all("a" <= c <= "z" for c in name)), "a bad name")
        last = int(room)
        total += 1
need(total <= 20000, "too many entries")

need(AT == len(DATA), "extra lines at the end")
