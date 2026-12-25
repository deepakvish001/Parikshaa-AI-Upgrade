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


n, m = ints(2, 1, 10**5)
need(n + m <= 10**5, "n + m is at most 100000")
dosa = ints(n, 1, 10**9)
paratha = ints(m, 1, 10**9)
need(all(x < y for x, y in zip(dosa, dosa[1:])), "dosa must increase")
need(all(x < y for x, y in zip(paratha, paratha[1:])), "paratha must increase")
need(not set(dosa) & set(paratha), "a token is in both lists")

need(AT == len(DATA), "extra lines at the end")
