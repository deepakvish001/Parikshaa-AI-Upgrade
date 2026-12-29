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


q = ints(1, 1, 1000)[0]
shape = {"text": "w", "append": "wws", "format": "nnws", "erase": "nn", "runs": "", "pool": ""}
asked = 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in shape and len(a) == len(shape[name]), "a command and its words")
    for i, (k, w) in enumerate(zip(shape[name], a)):
        if k == "w":
            most = 20 if name == "append" and i == 0 else 10
            need(1 <= len(w) <= most and all("a" <= c <= "z" for c in w), "a word of a-z")
        else:
            need(w.isdigit() and (1 if k == "s" else 0) <= int(w) <= (99 if k == "s" else 30000), "a number")
    asked += name not in ("text", "append")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
