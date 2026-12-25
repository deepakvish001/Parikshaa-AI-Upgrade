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


s = line().strip()
need(1 <= len(s) <= 10**5, "bad length")
need(set(s) <= set("TF?:0123456789"), "bad character")
want = 1
i = 0
while want:
    need(i < len(s) and s[i] not in "?:", "a value or a sensor is expected")
    if s[i + 1 : i + 2] == "?":
        need(s[i] in "TF", "a sensor must be T or F")
        want += 1
        i += 2
    else:
        want -= 1
        i += 1
        if want:
            need(s[i : i + 1] == ":", "a : is expected")
            i += 1
need(i == len(s), "extra characters")

need(AT == len(DATA), "extra lines at the end")
