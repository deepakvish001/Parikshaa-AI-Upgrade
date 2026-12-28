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
for _ in range(t):
    head = line().split()
    need(len(head) == 2 and head[0].isdigit() and head[1].isdigit(), "s n")
    s, n = int(head[0]), int(head[1])
    need(s <= 8 and 1 <= n <= 20000, "s from 0 to 8, n from 1 to 20000")
    total += n
    need(total <= 20000, "the sum of n is at most 20000")
    for _ in range(s):
        w = line().split()
        need(len(w) > 0 and w[0] in ("turn", "stretch", "slant"), "a move")
        need(len(w) == (3 if w[0] == "stretch" else 2), "the numbers of the move")
        top = 360 if w[0] == "turn" else 3
        need(all(-top <= float(v) <= top for v in w[1:]), "a number of the move is too large")
    for _ in range(n):
        w = line().split()
        need(len(w) == 2 and all(-1000 <= float(v) <= 1000 for v in w), "x y from -1000 to 1000")

need(AT == len(DATA), "extra lines at the end")
