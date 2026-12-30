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


q = ints(1, 1, 150)[0]
seen = set()
for _ in range(q):
    w = line().split(" ")
    if w == ["restart"]:
        continue
    need(w[0] == "book" and 4 <= len(w) <= 11 and w[1].isalnum() and w[1] not in seen, "a bad line, or a wedding twice")
    seen.add(w[1])
    if w[2] != "-":
        c = w[2].split(",")
        need(len(c) <= 12 and all(x.isdigit() and 1 <= int(x) <= 100 for x in c), "bad crashes")
    steps = [x.split(":") for x in w[3:]]
    need(all(len(s) == 3 and s[0].isalnum() and s[1] in ("ok", "no") and s[2] in "012345" and s[2] for s in steps), "a bad step")
    need(len({s[0] for s in steps}) == len(steps), "a step twice")

need(AT == len(DATA), "extra lines at the end")
