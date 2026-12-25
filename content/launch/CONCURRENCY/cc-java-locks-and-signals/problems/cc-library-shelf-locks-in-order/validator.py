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


s, q = ints(2, 1)
need(2 <= s <= 8 and q <= 40, "s or q out of range")
for _ in range(q):
    w = line().split()
    need(w and w[0] in ("W", "I", "T", "E"), "unknown round")
    kind = w[0]
    at = 1
    if kind == "E":
        need(len(w) > 1 and w[1] in ("0", "1"), "bad method")
        at = 2
    lists = []
    for i in range(1 if kind == "E" else 2):
        need(at < len(w), "short line")
        n = int(w[at])
        items = [int(x) for x in w[at + 1:at + 1 + n]]
        low = 0 if kind == "T" and i == 0 else 1
        need(low <= n <= 4 and len(items) == n and len(set(items)) == n and all(0 <= x < s for x in items), "bad list")
        lists.append(items)
        at += 1 + n
    need(at == len(w), "extra words")
    if kind == "I":
        need(not set(lists[0]) & set(lists[1]), "lists of I share a shelf")

need(AT == len(DATA), "extra lines at the end")
