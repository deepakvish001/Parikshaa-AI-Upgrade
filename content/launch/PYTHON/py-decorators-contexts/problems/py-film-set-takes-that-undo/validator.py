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


(q,) = ints(1, 1)
need(q <= 3000, "too many steps")
depth = 0
size = {"put": 3, "drop": 2, "see": 2, "cut": 1, "soft": 2, "hard": 2, "end": 1}
for _ in range(q):
    p = line().split()
    need(p and p[0] in size and len(p) == size[p[0]], "bad step")
    if p[0] in ("soft", "hard"):
        depth += 1
    if p[0] == "end":
        depth -= 1
    need(0 <= depth <= 100, "bad nesting")
need(depth == 0, "unclosed take")

need(AT == len(DATA), "extra lines at the end")
