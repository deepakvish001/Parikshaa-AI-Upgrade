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


q = ints(1, 4, 2001)[0]
s = ints(4, 0, 60000)
need(1 <= s[0] <= 10 and s[1] <= s[2] and 1 <= s[3] <= 20, "secs, low, high or calm out of range")
r = [int(x) for x in line().split(" ")]
need(1 <= len(r) <= 8 and all(100 <= x <= 20000 for x in r), "rates out of range")
need(all(a < b for a, b in zip(r, r[1:])), "rates must grow")
at, pieces, nets = -1, 0, 0
for _ in range(q - 2):
    w = line().split(" ")
    need(len(w) == 3 and w[0] in ("net", "piece") and w[1].isdigit() and w[2].isdigit(), "net or piece and two numbers")
    a, b = int(w[1]), int(w[2])
    if w[0] == "net":
        need(pieces == 0, "net lines come before the pieces")
        need(a == 0 if nets == 0 else at < a <= 10**8, "net times start at 0 and grow")
        need(50 <= b <= 100000, "kbps out of range")
        at, nets = a, nets + 1
    else:
        need(nets > 0, "no net line")
        need(a <= 60000 and b < len(r), "wait or top out of range")
        pieces += 1
need(pieces > 0, "no piece")

need(AT == len(DATA), "extra lines at the end")
