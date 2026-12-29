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


q = ints(1, 2, 1001)[0]
size, points = ints(2, 1, 1013)
need(size in (101, 503, 1013) and points <= 20, "size or points")
on, seen = set(), set()
for _ in range(q - 1):
    w = line().split(" ")
    need(len(w) == 2 and w[0] in ("join", "leave", "put"), "join, leave or put")
    need(1 <= len(w[1]) <= 8 and w[1].isascii() and w[1].isalnum() and w[1] == w[1].lower(), "a name of 1 to 8 letters or digits")
    if w[0] == "join":
        need(w[1] not in on, "joins twice")
        on.add(w[1])
        seen.add(w[1])
        need(len(seen) <= 20, "too many servers")
    elif w[0] == "leave":
        need(w[1] in on and len(on) > 1, "nobody to leave, or the last one")
        on.remove(w[1])
    else:
        need(on, "a put before the first join")

need(AT == len(DATA), "extra lines at the end")
