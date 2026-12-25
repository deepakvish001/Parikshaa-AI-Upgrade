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
need(n <= 100 and q <= 2000, "n or q is too large")
for _ in range(n):
    w = line().split()
    need(len(w) == 2 and 1 <= len(w[0]) <= 5 and w[0].isalpha() and w[0].isupper() and w[1].isdigit() and int(w[1]) <= 100000, "bad ticket")
for _ in range(q):
    w = line().split()
    size = {"show": 2, "raw": 2, "num": 2, "tag": 2, "plate": 3, "diff": 3, "less": 3, "row": 3, "top": 1, "add": 3}
    need(len(w) >= 1 and w[0] in size and len(w) == size[w[0]] and all(x.isdigit() for x in w[1:]), "bad operation")
    if w[0] != "top":
        need(1 <= int(w[1]) <= n, "bad ticket number")
    if w[0] in ("plate", "diff", "less", "row"):
        need(1 <= int(w[2]) <= n, "bad ticket number")
    if w[0] == "add":
        need(int(w[2]) <= 100000, "p too large")

need(AT == len(DATA), "extra lines at the end")
