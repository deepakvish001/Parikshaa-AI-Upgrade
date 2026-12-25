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


k, q = ints(2, 1)
need(k <= 20 and q <= 2000, "k or q is too large")
size = {"put": 4, "add": 4, "show": 2, "same": 3, "plus": 3}
seen = set()
adds = 0
for _ in range(q):
    p = line().split()
    need(p and p[0] in size and len(p) == size[p[0]], "bad command")
    ids = {"put": p[1:2], "add": p[1:], "show": p[1:], "same": p[1:], "plus": p[1:2]}[p[0]]
    need(all(1 <= int(t) <= k for t in ids), "bill out of range")
    adds += p[0] == "add"
    if p[0] == "put":
        need(1 <= len(p[2]) <= 8 and p[2].isalpha() and p[2].islower(), "bad name")
        need(1 <= int(p[3]) <= 100, "bad quantity")
        seen.add(p[2])
    if p[0] == "plus":
        need(-100 <= int(p[2]) <= 100, "bad number")
need(len(seen) <= 30, "too many names")
need(adds <= 60, "too many add commands")

need(AT == len(DATA), "extra lines at the end")
