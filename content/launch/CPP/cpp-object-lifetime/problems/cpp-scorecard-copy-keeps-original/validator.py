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
need(n <= 200 and q <= 2000, "n or q is too large")
size = []
alive = []
for _ in range(n):
    p = [int(v) for v in line().split()]
    need(1 <= p[0] <= 50 and len(p) == p[0] + 1 and all(0 <= v <= 100000 for v in p[1:]), "bad card")
    size.append(p[0])
    alive.append(True)
for _ in range(q):
    p = line().split()
    need(p[0] in ("try", "dup", "edit", "bin") and len(p) == (4 if p[0] in ("try", "edit") else 2), "bad command")
    i = int(p[1]) - 1
    need(0 <= i < len(size), "bad card number")
    if len(p) == 4:
        need(1 <= int(p[2]) <= size[i] and 0 <= int(p[3]) <= 100000, "bad over or value")
    if p[0] == "dup" and alive[i]:
        size.append(size[i])
        alive.append(True)
    if p[0] == "bin":
        alive[i] = False

need(AT == len(DATA), "extra lines at the end")
