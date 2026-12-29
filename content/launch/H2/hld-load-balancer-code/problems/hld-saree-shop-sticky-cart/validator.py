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
changes, servers = 0, set()
for _ in range(q):
    w = line().split(" ")
    need(len(w) == 2 and w[0] in ("visit", "up", "down"), "visit, up or down, and a name")
    need(1 <= len(w[1]) <= 8 and w[1].isalnum() and w[1] == w[1].lower(), "a bad name")
    if w[0] != "visit":
        changes += 1
        servers.add(w[1])
need(changes <= 100 and len(servers) <= 12, "too many changes or servers")

need(AT == len(DATA), "extra lines at the end")
