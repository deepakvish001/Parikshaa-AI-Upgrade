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
size = {"new": 0, "parcel": 2, "sack": 2, "crate": 3, "bucket": 1, "pour": 2, "names": 0, "heaviest": 0}
seen, buckets, asked = set(), set(), 0
for _ in range(q):
    word, *rest = line().split(" ")
    need(word in size and len(rest) == size[word], "a command and its words")
    need(all(x.isdigit() and 1 <= int(x) <= 10000 for x in rest[1:]), "a number out of range")
    need(word not in ("sack", "crate") or int(rest[1]) <= 100, "kilos or bottles")
    if word == "pour":
        need(rest[0] in buckets, "no such bucket")
    elif rest:
        need(rest[0].isalnum() and rest[0] == rest[0].lower() and rest[0] not in seen, "a new name")
        seen.add(rest[0])
        if word == "bucket":
            buckets.add(rest[0])
    asked += word in ("names", "heaviest")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
