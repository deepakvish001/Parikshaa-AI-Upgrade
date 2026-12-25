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


n, q = ints(2, 0)
need(n <= 200 and 1 <= q <= 300, "n or q is out of range")
def title(t):
    need(1 <= len(t) <= 8 and t.isalpha() and t.islower(), "bad title")
books = line().split()
need(len(books) == n, "wrong number of books")
for t in books:
    title(t)
for _ in range(q):
    w = line().split()
    need(len(w) >= 1, "empty request")
    if w[0] == "TAKE":
        need(len(w) == 1, "bad TAKE")
    elif w[0] in ("ADD", "DROP"):
        need(len(w) == 2, "bad request")
        title(w[1])
    elif w[0] == "PUT":
        need(len(w) == 3 and w[1].isdigit() and int(w[1]) <= 1000, "bad PUT")
        title(w[2])
    else:
        need(w[0] == "BOX" and len(w) <= 6, "bad request")
        for t in w[1:]:
            title(t)

need(AT == len(DATA), "extra lines at the end")
