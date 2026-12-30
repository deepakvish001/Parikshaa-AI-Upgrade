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


q = ints(1, 2, 3001)[0]
ints(1, 1, 100)
top = 0
for _ in range(q - 1):
    w = line().split(" ")
    if w[0] in ("follow", "unfollow"):
        need(len(w) == 3 and w[1].isalnum() and w[2].isalnum() and w[1] != w[2], "two different names")
    elif w[0] == "post":
        need(len(w) == 3 and w[1].isalnum() and w[2].isdigit() and top < int(w[2]) <= 10**6, "a maker and a larger id")
        top = int(w[2])
    elif w[0] == "delete":
        need(len(w) == 2 and w[1].isdigit() and 1 <= int(w[1]) <= 10**6, "an id")
    else:
        need(w[0] == "page" and len(w) == 4 and w[1].isalnum() and w[2].isdigit() and w[3].isdigit(), "a page")
        need(int(w[2]) <= 10**6 and 1 <= int(w[3]) <= 50, "before or size out of range")

need(AT == len(DATA), "extra lines at the end")
