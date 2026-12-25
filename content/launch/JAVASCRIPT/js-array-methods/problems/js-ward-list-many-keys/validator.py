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


n = ints(1, 1, 200)[0]
names = set()
for _ in range(n):
    p = line().split(" ")
    need(len(p) == 4, "a patient has four parts")
    need(p[0].isalpha() and p[0].islower() and len(p[0]) <= 8 and p[0] not in names, "bad name")
    names.add(p[0])
    need(p[1].isalpha() and p[1].islower(), "bad ward")
    need(1 <= int(p[2]) <= 100 and 0 <= int(p[3]) <= 120, "bad number")
q = ints(1, 1, 200)[0]
for _ in range(q):
    p = line().split(" ")
    k = int(p[0])
    need(0 <= k <= 4 and len(p) == 1 + 2 * k, "bad query")
    need(len(set(p[1::2])) == k and all(f in ("name", "ward", "urgency", "age") for f in p[1::2]), "bad field")
    need(all(d in ("asc", "desc") for d in p[2::2]), "bad direction")

need(AT == len(DATA), "extra lines at the end")
