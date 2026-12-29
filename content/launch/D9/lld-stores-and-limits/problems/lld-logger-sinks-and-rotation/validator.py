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
levels = ("debug", "info", "warn", "error")
good = set("abcdefghijklmnopqrstuvwxyz0123456789_-")
files = set()
attached = printed = 0
for _ in range(q):
    what, *w = line().split(" ")
    need(all(x and set(x) <= good for x in w), "a word")
    if what == "file":
        need(len(w) == 3 and w[0] != "console" and w[0] not in files, "a new file")
        need(w[1].isdigit() and 1 <= int(w[1]) <= 500 and w[2].isdigit() and int(w[2]) <= 5, "limit and keep")
        files.add(w[0])
    elif what == "attach":
        need(len(w) == 4 and w[0] in ("a", "b") and (w[1] == "console" or w[1] in files), "a target")
        need(w[2] in ("plain", "short", "count") and w[3] in levels, "format and level")
        attached += 1
    elif what == "log":
        need(len(w) >= 3 and w[0] in ("a", "b") and w[1] in levels and len(" ".join(w[2:])) <= 60, "a record")
        printed += 1
    else:
        need(what == "files" and len(w) == 1 and w[0] in files, "a known file")
        printed += 1
need(attached <= 20, "too many targets")
need(printed > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
