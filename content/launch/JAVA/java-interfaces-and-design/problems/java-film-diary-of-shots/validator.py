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


q = ints(1, 1)[0]
need(q <= 100000, "q is too large")
for _ in range(q):
    w = line().split()
    if w[0] == "total":
        need(len(w) == 2 and w[1] in ("talk", "fight", "song", "retake", "all"), "bad total")
        continue
    limits = {"talk": [(1, 20)], "fight": [(1, 50), (1, 60)], "song": [(1, 60), (0, 1)], "retake": [(1, 100000)]}
    need(w[0] in limits and len(w) == 1 + len(limits[w[0]]), "bad command")
    for x, (lo, hi) in zip(w[1:], limits[w[0]]):
        need(lo <= int(x) <= hi, "value out of range")

need(AT == len(DATA), "extra lines at the end")
