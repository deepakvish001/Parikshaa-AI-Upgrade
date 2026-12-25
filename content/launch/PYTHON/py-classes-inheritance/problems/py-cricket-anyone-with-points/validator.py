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


q = ints(1, 1, 1000)[0]
talks = 0
for _ in range(q):
    w = line().split()
    if w == ["tally"]:
        talks += 1
        continue
    need(w[0] in ("bat", "bowl", "fan", "coach", "guest", "new"), "kind")
    need(len(w) == (2 if w[0] == "fan" else 3), "length")
    need(w[1].isalpha() and w[1].islower() and len(w[1]) <= 10, "name")
    if w[0] != "fan":
        low, high = {"bat": (0, 1000), "bowl": (0, 10)}.get(w[0], (-1000, 1000))
        need(low <= int(w[2]) <= high, "value")
need(1 <= talks <= 200, "tally count")

need(AT == len(DATA), "extra lines at the end")
