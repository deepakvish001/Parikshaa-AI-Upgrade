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


q = ints(1, 2, 2001)[0]
size, points, extra = ints(3, 0, 1013)
need(size in (101, 503, 1013) and 1 <= points <= 20 and extra <= 100, "size, points or extra")
on, seen = set(), set()
for _ in range(q - 1):
    w = line().split(" ")
    need(len(w) == 2 and w[0] in ("up", "down", "connect", "close"), "up, down, connect or close")
    need(1 <= len(w[1]) <= 8 and w[1].isascii() and w[1].isalnum() and w[1] == w[1].lower(), "a name of 1 to 8 letters or digits")
    if w[0] == "up":
        need(w[1] not in on, "is up already")
        on.add(w[1])
        seen.add(w[1])
        need(len(seen) <= 20, "too many servers")
    elif w[0] == "down":
        need(w[1] in on and len(on) > 1, "not up, or the last one")
        on.remove(w[1])
    else:
        need(on, "a bus before the first server")

need(AT == len(DATA), "extra lines at the end")
