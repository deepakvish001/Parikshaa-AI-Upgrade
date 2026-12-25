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


cap, q = ints(2, 1)
need(cap <= 5 and q <= 40, "cap or q too large")
held = givers = takers = 0
closed = False
for _ in range(q):
    w = line().split()
    need(w and w[0] in ("P", "T", "C"), "unknown command")
    if w[0] == "P":
        need(len(w) == 2 and 1 <= int(w[1]) <= 10**6, "bad book")
        if closed:
            pass
        elif takers:
            takers -= 1
        elif held < cap:
            held += 1
        else:
            givers += 1
    elif w[0] == "T":
        need(len(w) == 1 and givers < 2, "take while two givers wait")
        if held:
            if givers:
                givers -= 1
            else:
                held -= 1
        elif not closed:
            takers += 1
    else:
        need(len(w) == 1, "extra words")
        closed = True
        givers = takers = 0

need(AT == len(DATA), "extra lines at the end")
