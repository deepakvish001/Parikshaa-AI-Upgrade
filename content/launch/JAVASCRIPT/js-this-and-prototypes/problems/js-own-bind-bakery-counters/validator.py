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
need(n <= 1000 and q <= 2500, "n or q is too large")
made = []
total = 0
for _ in range(q):
    t = line().split()
    need(t and t[0] in ("bind", "run", "give"), "bad operation")
    head = 3 if t[0] == "run" else 4
    need(len(t) >= head, "short line")
    f, k = int(t[1]), int(t[head - 1])
    need(0 <= k <= 25000 and len(t) == head + k, "bad k")
    need(all(0 <= int(x) <= 1000 for x in t[head:]), "item out of range")
    total += k
    if t[0] != "run":
        need(1 <= int(t[2]) <= n, "bad counter")
    if t[0] == "bind":
        need(0 <= f <= len(made), "bad button")
        d, size = made[f - 1] if f else (0, 0)
        need(d + 1 <= 51 and size + k <= 25000, "chain or preset too long")
        made.append((d + 1, size + k))
    else:
        need(1 <= f <= len(made), "bad button")
need(total <= 100000, "too many items")

need(AT == len(DATA), "extra lines at the end")
