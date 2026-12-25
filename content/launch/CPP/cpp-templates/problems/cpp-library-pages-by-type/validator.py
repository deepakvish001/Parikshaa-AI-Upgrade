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
total = 0


def number(v, lo=0):
    need(lo <= int(v) <= 10**9, "bad number")


def title(s):
    need(1 <= len(s) <= 10 and s.isalpha() and s.islower(), "bad title")


for _ in range(q):
    part = line().split()
    pos = 1

    def take():
        global pos
        need(pos < len(part), "line too short")
        pos += 1
        return part[pos - 1]

    def length(lo=0):
        global total
        k = int(take())
        need(lo <= k <= 20000, "bad length")
        total += max(k, 0)
        return k

    op = part[0]
    need(op in "12345678" and len(op) == 1, "bad code")
    if op == "1":
        number(take())
    elif op == "2":
        title(take())
    elif op in ("3", "4"):
        for _ in range(length()):
            number(take(), -1 if op == "4" else 0)
    elif op == "5":
        for _ in range(length()):
            for _ in range(length()):
                title(take())
    elif op == "6":
        for _ in range(length()):
            number(take())
        s = take()
        if s != "-":
            title(s)
    elif op == "7":
        for _ in range(length()):
            title(take())
            number(take())
    else:
        for _ in range(max(0, length(-1))):
            number(take())
    need(pos == len(part), "extra tokens")
need(total <= 20000, "too many items")

need(AT == len(DATA), "extra lines at the end")
