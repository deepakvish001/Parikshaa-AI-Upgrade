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


(t,) = ints(1, 1, 500)
import re
for _ in range(t):
    row = line()
    need(" " in row, "d and a note are needed")
    d, note = row.split(" ", 1)
    need(d.lstrip("-").isdigit() and -100000 <= int(d) <= 100000, "bad d")
    need(1 <= len(note) <= 200, "note length")
    rest = re.sub(r"(?<![0-9])([01][0-9]|2[0-3]):[0-5][0-9](?![0-9])", "#", note)
    need(not re.search(r"[0-9]:", rest), "a colon after a digit outside a time")

need(AT == len(DATA), "extra lines at the end")
