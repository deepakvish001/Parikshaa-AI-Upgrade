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
for _ in range(q):
    w = line().split()
    if w[0] == "reg":
        need(len(w) >= 4 and w[1] in ("1", "2") and w[3] in ("add", "times", "less", "pack"), "bad reg")
        if w[3] == "times":
            need(len(w) == 5 and 0 <= int(w[4]) <= 9, "bad times")
        elif w[3] == "add":
            need(len(w) <= 9 and all(0 <= int(a) <= 1000 for a in w[4:]), "bad add")
        else:
            for a in w[4:]:
                key, val = a.split("=")
                need(key in (("percent", "keep") if w[3] == "less" else ("size",)), "bad key")
                need(0 <= int(val) <= (100 if key == "percent" else 1000) and (key != "size" or int(val) >= 1), "bad value")
    elif w[0] == "build":
        need(4 <= len(w) <= 14 and w[1] in ("1", "2") and 1 <= int(w[2]) <= 100, "bad build")
        need(w[3] == "-" or 0 <= int(w[3]) <= 1000000, "bad limit")
    else:
        need(len(w) == 3 and w[0] == "run" and 1 <= int(w[1]) <= 100 and 0 <= int(w[2]) <= 1000000, "bad run")

need(AT == len(DATA), "extra lines at the end")
