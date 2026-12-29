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


import re
q = ints(1, 1, 2000)[0]
word = r"[a-z0-9_-]+"
for _ in range(q):
    row = line()
    if row.startswith("alert "):
        m = re.fullmatch(rf"alert ([1-9]) ({word}(?: {word})*)", row)
        need(m is not None and len(m.group(2)) <= 80, "an alert")
    elif row.startswith("drop "):
        need(re.fullmatch(rf"drop {word}", row) is not None, "a drop")
    elif row.startswith("mail "):
        need(re.fullmatch(rf"mail {word} {word} {word}", row) is not None, "a mail channel")
    else:
        m = re.fullmatch(rf"(sms|pager|digest) {word} {word} (\d+)", row)
        need(m is not None, "a channel")
        need(1 <= int(m.group(2)) <= {"sms": 100, "pager": 9, "digest": 20}[m.group(1)], "a setting out of range")

need(AT == len(DATA), "extra lines at the end")
