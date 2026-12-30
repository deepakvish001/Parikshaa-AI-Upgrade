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


q = ints(1, 2, 2001)[0]
n, w, r = ints(3, 1, 9)
need(w <= n and r <= n, "w or r larger than n")
down = set()
for _ in range(q - 1):
    p = line().split(" ")
    if p[0] in ("down", "up"):
        need(len(p) == 2 and p[1].isdigit() and int(p[1]) < n, "a node's number")
        need((int(p[1]) in down) == (p[0] == "up"), "the node is so already")
        down ^= {int(p[1])}
    elif p[0] == "write":
        need(len(p) == 3 and p[1].isalpha() and p[2].isalnum(), "write, a book and a shelf")
    else:
        need(len(p) == 3 and p[0] == "read" and p[1].isalpha() and p[2].isdigit() and int(p[2]) < n, "read, a book and a node")

need(AT == len(DATA), "extra lines at the end")
