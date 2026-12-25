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


words = line().split()
need(2 <= len(words) <= 100000, "size")
depth = 0
for i, w in enumerate(words):
    need(i == 0 or depth > 0, "after the outer trunk")
    if w == "(":
        depth += 1
        need(depth <= 101, "too deep")
    elif w == ")":
        depth -= 1
    else:
        need(depth > 0 and w.isdigit() and 1 <= int(w) <= 1000, "price")
need(words[0] == "(" and depth == 0, "brackets")
q = ints(1, 1, 1000)[0]
ints(q, 0, 100000)

need(AT == len(DATA), "extra lines at the end")
