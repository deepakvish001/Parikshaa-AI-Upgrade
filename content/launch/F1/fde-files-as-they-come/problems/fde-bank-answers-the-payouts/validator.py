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


import json


def raw():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    return DATA[AT - 1]


t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(raw())
    need(set(c) == {"text", "layout"} and len(c["text"]) <= 6000 and "\t" not in c["text"], "text and layout")
    need(1 <= len(c["layout"]) <= 8 and len({f[0] for f in c["layout"]}) == len(c["layout"]), "1 to 8 different fields")
    for name, first, last, kind in c["layout"]:
        need(1 <= first <= last <= 80 and kind in ("text", "paise"), "a field of the layout")
        for row in c["text"].replace("\r\n", "\n").split("\n"):
            need("\r" not in row, "a line end")
            if row.startswith("D") and kind == "paise":
                piece = row[first - 1:last].strip()
                piece = piece[:-1] if piece.endswith("-") else piece
                need(row[first - 1:last].strip() == "" or (piece.isdigit() and len(piece) <= 12), "digits and perhaps a minus")

need(AT == len(DATA), "extra lines at the end")
