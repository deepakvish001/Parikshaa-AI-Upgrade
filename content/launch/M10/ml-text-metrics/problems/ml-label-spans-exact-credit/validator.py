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


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    s, k = ints(2, 1, 5000)
    need(k <= 10, "k is at most 10")
    types = line().split(" ")
    need(len(types) == k and len(set(types)) == k, "k different types")
    need(all(1 <= len(x) <= 8 and all("A" <= ch <= "Z" for ch in x) for x in types), "a type has 1 to 8 capital letters")
    allowed = {"O"} | {a + "-" + x for a in "BI" for x in types}
    for _ in range(s):
        x, y = line().split(" "), line().split(" ")
        need(len(x) == len(y) and len(x) <= 20000, "both rows have the same length")
        need(set(x) <= allowed and set(y) <= allowed, "an unknown tag")
        total += len(x)
need(total <= 40000, "at most 40000 words in all")

need(AT == len(DATA), "extra lines at the end")
