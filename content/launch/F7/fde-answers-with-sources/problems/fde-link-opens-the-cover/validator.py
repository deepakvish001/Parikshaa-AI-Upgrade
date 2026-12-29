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
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"book", "start"} and set(c["book"]) == {"folder", "file", "front", "pages"}, "book and start")
    b = c["book"]
    need(b["folder"].endswith("/") and 1 <= len(b["file"]) <= 100 and "/" not in b["file"], "folder or file")
    need(len(b["pages"]) <= 900 and 0 <= b["front"] <= len(b["pages"]), "pages or front")
    need(0 <= c["start"] < 10 ** 7, "start out of range")
    need(not b["pages"] or b["pages"][0] == 0, "the first page begins at 0")
    need(all(x <= y for x, y in zip(b["pages"], b["pages"][1:])) and max(b["pages"] + [0]) < 10 ** 7, "pages in order")

need(AT == len(DATA), "extra lines at the end")
