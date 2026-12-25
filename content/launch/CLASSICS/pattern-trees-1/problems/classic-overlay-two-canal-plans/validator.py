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


for _ in range(2):
    k = ints(1, 0, 20000)[0]
    kids = []
    seen = set()
    for i in range(k):
        v, l, r = ints(3, -20000, 20000)
        need(-1000 <= v <= 1000, "value out of range")
        for c in (l, r):
            if c != 0:
                need(2 <= c <= k and c not in seen, "bad child")
                seen.add(c)
        kids.append((l, r))
    if k:
        need(len(seen) == k - 1, "every node but the root needs one parent")
        order = [1]
        for node in order:
            order.extend(c for c in kids[node - 1] if c)
        need(len(order) == k, "not one tree")

need(AT == len(DATA), "extra lines at the end")
