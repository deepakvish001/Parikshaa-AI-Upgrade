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


n, q = ints(2, 1, 40000)
board = line().split()
need(len(board) == n, "the board must have n words")
names = line().split()
need(len(names) == q, "there must be q names")
ok = lambda w: 1 <= len(w) <= 8 and all("a" <= c <= "z" for c in w)
real = [w for w in board if w != "-"]
need(all(ok(w) for w in real), "bad name on the board")
need(all(ok(w) for w in names), "bad asked name")
need(all(a < b for a, b in zip(real, real[1:])), "board names must increase")

need(AT == len(DATA), "extra lines at the end")
