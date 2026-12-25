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


t = ints(1, 1)[0]
need(t <= 200, "t is too large")
for _ in range(t):
    s, k = ints(2, 1)
    need(s <= 60 and k <= 6, "sheet too large")
    subs = line().split()
    need(len(subs) == k and len(set(subs)) == k, "bad subjects")
    names = set()
    for _ in range(s):
        row = line().split()
        need(len(row) == k + 1 and row[0] not in names, "bad row")
        names.add(row[0])
        need(all(v == "-" or (v.isdigit() and int(v) <= 100) for v in row[1:]), "bad mark")

need(AT == len(DATA), "extra lines at the end")
