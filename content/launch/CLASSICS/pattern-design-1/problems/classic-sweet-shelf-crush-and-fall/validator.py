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
h, w = ints(2, 1, 40000)
need(h * w <= 40000, "too many cells")
rows = []
for _ in range(h):
    row = line()
    need(re.fullmatch("[A-Z]{%d}" % w, row) is not None, "bad row")
    rows.append(row)
run = re.compile(r"([A-Z])\1\1+")
rounds = 0
while True:
    cells = [list(row) for row in rows]
    found = False
    for i, text in enumerate(rows):
        for hit in run.finditer(text):
            found = True
            cells[i][hit.start():hit.end()] = "." * len(hit.group())
    for j, column in enumerate(zip(*rows)):
        for hit in run.finditer("".join(column)):
            found = True
            for i in range(hit.start(), hit.end()):
                cells[i][j] = "."
    if not found:
        break
    rounds += 1
    need(rounds <= 50, "more than 50 rounds")
    fallen = []
    for column in zip(*cells):
        left = "".join(column).replace(".", "")
        fallen.append("." * (h - len(left)) + left)
    rows = ["".join(row) for row in zip(*fallen)]

need(AT == len(DATA), "extra lines at the end")
