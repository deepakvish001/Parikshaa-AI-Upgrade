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


n, q = ints(2, 1, 35000)
up = set()
made = 0
asks = 0
for _ in range(q):
    part = line().split()
    need(len(part) > 0 and part[0] in ("+", "-", "?"), "a line starts with +, - or ?")
    values = [int(x) for x in part[1:]]
    if part[0] == "+":
        need(len(values) == 3, "+ u v d")
        need(1 <= values[0] <= n and 1 <= values[1] <= n and abs(values[2]) <= 10**9, "note out of range")
        made += 1
        up.add(made)
    elif part[0] == "-":
        need(len(values) == 1 and values[0] in up, "- j takes down a note that is up")
        up.discard(values[0])
    else:
        need(len(values) == 2 and 1 <= values[0] <= n and 1 <= values[1] <= n, "? u v")
        asks += 1
need(asks >= 1, "at least one question")

need(AT == len(DATA), "extra lines at the end")
