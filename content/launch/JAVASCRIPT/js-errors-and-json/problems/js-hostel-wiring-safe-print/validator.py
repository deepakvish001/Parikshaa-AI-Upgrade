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


import sys
sys.setrecursionlimit(5000)
n = ints(1, 1, 200)[0]
rows = []
for _ in range(n):
    p = line().split()
    k = int(p[1])
    need(p[0] in ("o", "a") and 0 <= k <= 20, "head")
    vals = p[2:] if p[0] == "a" else p[3::2]
    need(len(p) == 2 + (k if p[0] == "a" else 2 * k), "length")
    if p[0] == "o":
        need(len(set(p[2::2])) == k and all(x[0].isalpha() for x in p[2::2]), "keys")
    for v in vals:
        if v[0] == "@":
            need(0 <= int(v[1:]) < n, "ref")
        else:
            need(v in ("u", "z") or v[0] in "ns", "value")
    rows.append(vals)
opened = set()
total = [0]
def walk(i):
    if i in opened:
        return
    opened.add(i)
    for v in rows[i]:
        total[0] += 4
        need(total[0] <= 50000, "too big")
        if v[0] == "@":
            walk(int(v[1:]))
    opened.discard(i)
walk(0)

need(AT == len(DATA), "extra lines at the end")
