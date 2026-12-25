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


t, = ints(1, 1, 150)
for _ in range(t):
    a, b, c = ints(3, 0, 50)
    need(1 <= a <= 25 and b <= 25, "a or b out of range")
    have = {}
    for part, size in enumerate((a, b, c)):
        seen = set()
        for _ in range(size):
            p = line().split()
            need(len(p) == 2 and p[0].isalnum() and int(p[1]) >= 0 and p[0] not in seen, "bad line or repeated item")
            seen.add(p[0])
            if part < 2:
                need(int(p[1]) <= 1000, "qty too large")
                have[p[0]] = have.get(p[0], 0) + int(p[1])
            else:
                need(int(p[1]) <= have.get(p[0], -1), "sold more than there is")

need(AT == len(DATA), "extra lines at the end")
