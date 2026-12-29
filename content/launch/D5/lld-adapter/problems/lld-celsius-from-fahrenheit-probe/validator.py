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


q = ints(1, 1, 2000)[0]
low, high, asks, watched = None, None, 0, False
for _ in range(q):
    name, *rest = line().split(" ")
    need(name in ("probe", "meter", "show", "watch", "read", "check", "asked"), "an unknown command")
    need(low is not None or name in ("probe", "meter"), "the first command makes a thermometer")
    if name in ("read", "check", "asked"):
        need(not rest, "a question has no number")
        need(name != "check" or watched, "check before a watch")
        asks += 1
        continue
    need(len(rest) == 1 and rest[0].isdigit() and str(int(rest[0])) == rest[0], "one number")
    v = int(rest[0])
    if name == "watch":
        need(v <= 100, "limit")
        watched = True
        continue
    if name != "show":
        low, high = (32, 212) if name == "probe" else (0, 100)
    need(low <= v <= high, "a temperature out of range")
need(asks > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
