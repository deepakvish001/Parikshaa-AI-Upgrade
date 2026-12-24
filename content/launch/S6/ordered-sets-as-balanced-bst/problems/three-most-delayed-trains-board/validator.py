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


q = ints(1, 1, 10**5)[0]
boards = 0
for _ in range(q):
    parts = line().split()
    need(parts and parts[0] in ("delay", "arrive", "board"), "bad message")
    need(len(parts) == {"delay": 3, "arrive": 2, "board": 1}[parts[0]], "bad length")
    if len(parts) > 1:
        need(parts[1].isdigit() and 1 <= int(parts[1]) <= 10**5, "bad train")
    if len(parts) > 2:
        need(parts[2].isdigit() and 1 <= int(parts[2]) <= 1000, "bad minutes")
    boards += parts[0] == "board"
need(boards >= 1, "at least one board")

need(AT == len(DATA), "extra lines at the end")
