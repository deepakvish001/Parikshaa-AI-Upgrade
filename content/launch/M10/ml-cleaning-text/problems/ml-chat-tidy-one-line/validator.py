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


t = ints(1, 1, 60)[0]
for _ in range(t):
    for what, most in (("marks", 20), ("text", 2000)):
        need(AT < len(DATA), "a line is missing")
        AT += 1
        row = DATA[AT - 1]
        need(len(row) >= 2 and row[0] == '"' and row[-1] == '"', what + " must stand in double quotes")
        row = row[1:-1]
        need(len(row) <= most and all(32 <= ord(c) <= 126 and c != '"' for c in row), what + " is too long or has a wrong character")
        if what == "marks":
            need(len(set(row)) == len(row) and not any(c.isalnum() or c == " " for c in row), "marks are different and no letters")

need(AT == len(DATA), "extra lines at the end")
