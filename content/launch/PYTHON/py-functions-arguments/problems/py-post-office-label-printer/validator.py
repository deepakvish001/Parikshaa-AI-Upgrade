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


keys = ("city", "cod", "gate", "floor", "phone", "note", "pin", "wing")
q = ints(1, 1, 500)[0]
def good(s):
    return 1 <= len(s) <= 8 and s.isalnum()
for _ in range(q):
    p = line().split()
    need(len(p) >= 3 and p[0] in ("ok", "bad") and good(p[1]), "bad line")
    if p[0] == "bad":
        need(len(p) == 3 and good(p[2]), "bad value")
    else:
        need(len(p) == 3 + int(p[2]) and 0 <= int(p[2]) <= 8, "bad m")
        ks = [x.split("=")[0] for x in p[3:]]
        need(len(set(ks)) == len(ks) and all(k in keys for k in ks), "bad key")
        need(all(x.count("=") == 1 and good(x.split("=")[1]) for x in p[3:]), "bad pair")

need(AT == len(DATA), "extra lines at the end")
