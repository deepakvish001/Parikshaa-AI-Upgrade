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


k, q = ints(2, 1, 60000)
seen = set()
asked = False
for _ in range(q):
    a = line().split()
    if a == ["2"]:
        asked = True
        continue
    need(len(a) == 3 and a[0] == "1", "bad line")
    c, r = int(a[1]), int(a[2])
    need(1 <= c <= k and 1 <= r <= 1000000, "out of range")
    need(r not in seen, "roll repeats")
    seen.add(r)
need(asked, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
