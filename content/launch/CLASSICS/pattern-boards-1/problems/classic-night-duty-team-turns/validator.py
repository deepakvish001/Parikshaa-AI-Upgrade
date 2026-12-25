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


names = line()
need(1 <= len(names) <= 26 and all("a" <= c <= "z" for c in names), "names must be 1 to 26 lowercase letters")
need(all(a < b for a, b in zip(names, names[1:])), "names must be distinct and in alphabetical order")
ints(1, 1, len(names))
calls = line()
need(1 <= len(calls) <= 20000 and set(calls) <= {"N", "H"}, "calls must be 1 to 20000 letters N or H")

need(AT == len(DATA), "extra lines at the end")
