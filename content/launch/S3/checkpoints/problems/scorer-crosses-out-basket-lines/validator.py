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


q = ints(1, 1, 5 * 10**4)[0]
for _ in range(q):
    parts = line().split()
    if parts == ["cross"]:
        continue
    need(len(parts) == 3 and parts[0] == "add", "bad instruction")
    need(1 <= len(parts[1]) <= 8 and all("a" <= c <= "z" for c in parts[1]) and parts[1] != "none", "bad name")
    need(parts[2].isdigit() and 1 <= int(parts[2]) <= 10**6, "bad points")

need(AT == len(DATA), "extra lines at the end")
