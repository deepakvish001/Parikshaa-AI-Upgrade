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


q = ints(1, 1, 200)[0]
ok = lambda x: 1 <= len(x) <= 8 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789" for c in x)
for _ in range(q):
    sides = line().split(" | ")
    need(len(sides) == 2, "one bar between workers and partitions")
    now, old = sides[0].split(" "), sides[1].split(" ")
    need(1 <= len(now) <= 50 and all(map(ok, now)) and now == sorted(set(now)), "workers: different names in alphabetical order")
    need(1 <= len(old) <= 300 and all(w == "-" or ok(w) for w in old), "a bad partition owner")

need(AT == len(DATA), "extra lines at the end")
