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


n, = ints(1, 1, 1000)
for _ in range(n):
    need(AT < len(DATA), "a line is missing")
    parts = DATA[AT].split(" ", 2)
    AT += 1
    need(len(parts) == 3, "token, rotis and name are needed")
    need(parts[0].isdigit() and int(parts[0]) <= 99999, "bad token")
    need(parts[1].isdigit() and int(parts[1]) <= 20, "bad rotis")
    name = parts[2]
    need(1 <= len(name) <= 30 and name.strip(" ") != "" and all(c == " " or (c.isascii() and c.isalpha()) for c in name), "bad name")

need(AT == len(DATA), "extra lines at the end")
