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


import json
t = ints(1, 1, 12)[0]
names = {"node_rps": (100, 20000), "node_mb": (10, 8000), "write_ms": (1, 100), "fresh_ms": (1, 1000), "node_price": (1, 1000), "copy_price": (1, 1000), "budget": (1, 10**6)}
for _ in range(t):
    c = json.loads(line())
    need(set(c) == set(names) | {"pages"}, "the names of a need")
    for k, (lo, hi) in names.items():
        need(type(c[k]) is int and lo <= c[k] <= hi, f"{k} out of range")
    p = c["pages"]
    need(1 <= len(p) <= 30 and all(len(r) == 3 and all(type(x) is int for x in r) for r in p), "1 to 30 pages of three numbers")
    need(all(1 <= a <= 9999 and 1 <= b <= 50000 and 1 <= m <= 500 for a, b, m in p), "a page out of range")
    need(len({r[0] for r in p}) == len(p) and all(a[1] >= b[1] for a, b in zip(p, p[1:])), "ids differ and the hottest page is first")

need(AT == len(DATA), "extra lines at the end")
