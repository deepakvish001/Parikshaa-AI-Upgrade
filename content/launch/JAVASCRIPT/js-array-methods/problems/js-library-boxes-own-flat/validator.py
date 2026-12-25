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
total = 0
for _ in range(q):
    p = line().split(" ")
    need((p[0] == "flat" and len(p) == 3) or (p[0] == "map" and len(p) == 2), "bad command")
    if p[0] == "flat":
        need(p[1] in ("-", "inf") or -5 <= int(p[1]) <= 1000, "bad depth")
    text = p[-1]
    total += len(text)
    need(text.startswith("[") and text.endswith("]"), "not an array")
    level = 0
    for i, c in enumerate(text):
        need(c in "[],_-" or c.isdigit() or c.islower(), "bad character")
        level += (c == "[") - (c == "]")
        need(level <= 1000 and (level > 0 or i == len(text) - 1), "bad brackets")
    need(level == 0 and ",," not in text and ",]" not in text and "[," not in text, "bad array")
need(total <= 100000, "too long")

need(AT == len(DATA), "extra lines at the end")
