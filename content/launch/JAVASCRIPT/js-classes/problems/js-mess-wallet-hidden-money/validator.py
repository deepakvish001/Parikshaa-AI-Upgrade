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


n, q = ints(2, 1)
need(n <= 100 and q <= 5000, "n or q is too large")
size = {"add": 3, "pay": 3, "give": 4, "scribble": 3, "show": 2}
for _ in range(q):
    w = line().split()
    need(len(w) > 1 and w[0] in size and len(w) == size[w[0]], "bad command")
    need(1 <= int(w[1]) <= n, "bad wallet")
    if w[0] == "give":
        need(1 <= int(w[2]) <= n, "bad wallet")
    if w[0] != "show":
        need(-1000 <= int(w[-1]) <= 1000000, "bad amount")

need(AT == len(DATA), "extra lines at the end")
