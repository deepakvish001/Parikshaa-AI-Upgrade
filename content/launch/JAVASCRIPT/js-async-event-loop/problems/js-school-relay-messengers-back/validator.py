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


h, r = map(int, line().split())
need(1 <= h <= 100 and 0 <= r <= 40, "h, r")
for _ in range(h):
    p = line().split()
    need(len(p) >= 4, "a house line")
    k = int(p[1])
    need(1 <= k <= 8 and len(p) == 2 + 2 * k, "k")
    for word in [p[0]] + p[2::2]:
        need(1 <= len(word) <= 8 and word.isalpha() and word.islower(), "name")
    for w in p[3::2]:
        need(0 <= int(w) <= 5, "wait")

need(AT == len(DATA), "extra lines at the end")
