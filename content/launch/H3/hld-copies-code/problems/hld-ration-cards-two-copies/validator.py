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


q = ints(1, 2, 2001)[0]
size = ints(1, 1, 1024)[0]
need(size & (size - 1) == 0, "size is not a power of 2")
for _ in range(q - 1):
    w = line().split(" ")
    need(w[0] in ("both", "block", "district", "compare", "fix", "roots"), "no such command")
    need(len(w) == {"compare": 1, "roots": 1, "fix": 2}.get(w[0], 3), "wrong number of words")
    need(all(x.isdigit() for x in w[1:]), "not a number")
    if len(w) > 1:
        need(int(w[1]) < size, "no such card")
    if len(w) > 2:
        need(int(w[2]) <= 1000, "too many kilos")

need(AT == len(DATA), "extra lines at the end")
