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


r, c = ints(2, 1, 80)
rows = []
for _ in range(r):
    row = line()
    need(len(row) == c and set(row) <= set(".#@abcdefABCDEF"), "bad row")
    rows.append(row)
text = "".join(rows)
need(text.count("@") == 1, "exactly one start")
keys = sorted(ch for ch in text if "a" <= ch <= "f")
need("".join(keys) == "abcdef"[:len(keys)], "keys are the first k letters, each once")
need(all(ch.lower() in keys for ch in text if "A" <= ch <= "F"), "a gate needs its key")

need(AT == len(DATA), "extra lines at the end")
