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
used, asked = set(), 0
def cell(word):
    need(len(word) == 2 and word[0] in "abcdefghijklmnopqrstuvwxyz" and word[1] in "0123456789", "cell name")
    used.add(word)
for _ in range(q):
    command, *a = line().split(" ")
    need(command in ("set", "formula", "watch", "value") and a, "command")
    cell(a[0])
    asked += command != "watch"
    if command == "set":
        need(len(a) == 2 and a[1].isdigit() and int(a[1]) <= 1000, "number")
    elif command == "watch":
        need(len(a) == 2, "watch needs two cells")
        cell(a[1])
    elif command == "value":
        need(len(a) == 1, "value needs one cell")
    else:
        need(len(a) >= 4 and a[1] in ("sum", "max", "min"), "kind")
        need(a[2].isdigit() and 1 <= int(a[2]) <= 5 and int(a[2]) == len(a) - 3 == len(set(a[3:])), "cells of a formula")
        for w in a[3:]:
            cell(w)
need(len(used) <= 20, "too many cells")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
