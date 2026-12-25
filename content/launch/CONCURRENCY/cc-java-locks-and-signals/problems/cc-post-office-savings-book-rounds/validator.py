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
need(2 <= n <= 8 and q <= 40, "n or q out of range")
ints(n, 0, 1000000000)


def request(p):
    need(len(p) > 0 and p[0] in ("A", "D", "T"), "bad request")
    need(len(p) == {"A": 1, "D": 3, "T": 4}[p[0]], "bad length")
    need(all(x.isdigit() and str(int(x)) == x for x in p[1:]), "bad number")
    if p[0] != "A":
        need(all(1 <= int(x) <= n for x in p[1:-1]), "bad account")
        need(1 <= int(p[-1]) <= 1000000000, "bad amount")
    if p[0] == "T":
        need(p[1] != p[2], "same account")


for _ in range(q):
    parts = line().split(" | ")
    need(len(parts) == 2, "two requests")
    request(parts[0].split(" "))
    request(parts[1].split(" "))

need(AT == len(DATA), "extra lines at the end")
