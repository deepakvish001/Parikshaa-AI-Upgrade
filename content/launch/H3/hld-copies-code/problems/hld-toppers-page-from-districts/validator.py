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


q = ints(1, 3, 400)[0]
s = ints(1, 1, 200)[0]
need(q >= s + 2, "no page is asked for")
total, seen = 0, set()
for _ in range(s):
    text = line()
    if text == "-":
        continue
    last, size = 1000, 0
    for one in text.split(" "):
        w = one.split(":")
        need(len(w) == 2 and w[0].isalnum() and w[1].isdigit(), "name:marks")
        need(int(w[1]) <= last, "marks not sorted or too large")
        need(w[0] not in seen, "a name is used twice")
        seen.add(w[0])
        last = int(w[1])
        size += 1
    need(size <= 300, "too many rows in a shard")
    total += size
need(total <= 6000, "too many rows")
for _ in range(q - 1 - s):
    w = line().split(" ")
    need(len(w) == 2 and w[0] == "page" and w[1].isdigit() and 1 <= int(w[1]) <= 6000, "page and k")

need(AT == len(DATA), "extra lines at the end")
