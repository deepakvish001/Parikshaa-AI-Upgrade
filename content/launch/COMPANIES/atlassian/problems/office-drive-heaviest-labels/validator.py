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


n, k = ints(2, 1, 20000)
for _ in range(n):
    part = line().split()
    need(len(part) == 3, "a record has id, size and tags")
    need(1 <= int(part[0]) <= 10**9 and 0 <= int(part[1]) <= 10**9, "id or size out of range")
    tags = [] if part[2] == "-" else part[2].split(",")
    need(len(tags) <= 3 and len(set(tags)) == len(tags), "at most 3 different labels")
    need(all(t.isalpha() and t.islower() and len(t) <= 6 for t in tags), "bad label")
    need(int(part[1]) > 0 or not tags, "a deleted file has no labels")

need(AT == len(DATA), "extra lines at the end")
