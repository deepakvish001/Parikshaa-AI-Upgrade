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


q = ints(1, 1, 600)[0]
seen = {}
for _ in range(q):
    w = line().split(" ")
    if w[0] == "milk":
        need(len(w) == 4 and w[1].isalnum() and w[2].isalnum() and w[3].isdigit() and 1 <= int(w[3]) <= 100, "milk, slip, farmer, litres")
        need(seen.setdefault(w[1], w) == w, "a slip again with other data")
    elif w[0] == "crash":
        need(len(w) == 4 and w[1] in ("centre", "office") and w[2] in ("before", "after"), "crash, side, when, k")
        need(w[3].isdigit() and 1 <= int(w[3]) <= 50, "k out of range")
    elif w[0] == "round":
        need(len(w) == 2 and 1 <= len(w[1]) <= 20 and set(w[1]) <= set("x12rl"), "bad fates")
    else:
        need(len(w) == 2 and w[0] == "show" and w[1].isalnum(), "an unknown line")

need(AT == len(DATA), "extra lines at the end")
