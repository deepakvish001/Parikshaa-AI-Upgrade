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


q, = ints(1, 1)
need(q <= 500, "q is too large")
made = [None]
calls = 0
for _ in range(q):
    row = line().split()
    need(len(row) >= 3 and row[0] in ("B", "C"), "bad line")
    j, k = int(row[1]), int(row[2])
    items = row[3:]
    need(0 <= j < len(made) and 0 <= k <= 8 and len(items) == k, "bad j or k")
    need(all((x == "_" and row[0] == "B") or -1000 <= int(x) <= 1000 for x in items), "bad item")
    if row[0] == "B":
        made.append((j, items))
        continue
    calls += 1
    n = k
    while j:
        parent, preset = made[j]
        n = len(preset) + max(0, n - preset.count("_"))
        j = parent
    need(n <= 40, "too many arguments")
need(calls >= 1, "no call")

need(AT == len(DATA), "extra lines at the end")
