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


q = ints(1, 1, 400)[0]
size = {"rule": 2, "file": 3, "lock": 1, "choose": 0, "dry": 0, "clean": 0, "files": 0}
asked = 0
seen = set()
word = lambda w: 1 <= len(w) <= 12 and w.isalnum() and w == w.lower()
num = lambda w, lo, hi: w.isdigit() and lo <= int(w) <= hi
for i in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    need(i > 0 or name == "rule", "the first command is rule")
    if name == "rule":
        need(num(a[0], 0, 1000) and num(a[1], 0, 400), "days or keep")
    if name in ("file", "lock"):
        need(word(a[0]), "file name")
    if name == "file":
        need(a[0] not in seen and num(a[1], 1, 100000) and num(a[2], 0, 1000), "a new name, kb and age")
        seen.add(a[0])
    asked += size[name] == 0
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
