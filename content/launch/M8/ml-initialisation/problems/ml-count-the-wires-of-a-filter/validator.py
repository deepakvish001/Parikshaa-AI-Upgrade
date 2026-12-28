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


t = ints(1, 1, 2000)[0]
for _ in range(t):
    w = line().split()
    need(5 <= len(w) <= 8 and w[0] in ("conv", "transposed") and w[1] in ("xavier", "he-in", "he-out"), "kind rule groups shape")
    v = [int(x) for x in w[2:]]
    need(1 <= v[0] <= 1024 and 1 <= v[1] <= 1024 and 1 <= v[2] <= 1024, "channels and groups from 1 to 1024")
    need(v[1] % v[0] == 0, "groups divides the first number of the shape")
    need(all(1 <= x <= 11 for x in v[3:]), "filter sizes from 1 to 11")

need(AT == len(DATA), "extra lines at the end")
