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


q = ints(1, 1, 300)[0]
games = {}
asked = 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in ("game", "near", "script", "scribble", "play", "turn", "winner", "show") and len(a) >= 1, "a command")
    g = a.pop(0)
    need(g.isalnum() and g == g.lower(), "a game's name")
    if name == "game":
        need(len(a) >= 5 and all(x.isdigit() for x in a[:3]), "the numbers of a game")
        n, line_need, k = int(a[0]), int(a[1]), int(a[2])
        m = a[3:]
        need(2 <= line_need <= n <= 15 and 2 <= k <= 4 and len(m) == k == len(set(m)), "a game out of range")
        need(all(len(x) == 1 and "a" <= x <= "z" for x in m), "a mark is one small letter")
        games[g] = m
        continue
    need(g in games, "a game that was started")
    if name in ("near", "script", "scribble"):
        need(len(a) >= 1 and a.pop(0) in games[g], "a mark of the game")
    nums = [int(x) for x in a if x == "-1" or x.isdigit()]
    need(len(nums) == len(a), "whole numbers")
    if name == "near":
        need(len(a) == 1 and 0 <= nums[0] <= 300, "target")
    elif name == "script":
        need(len(a) >= 2 and 1 <= nums[0] <= 60 and len(a) == nums[0] + 1 and all(x <= 300 for x in nums), "cells")
    elif name == "play":
        need(len(a) == 1 and 1 <= nums[0] <= 60, "steps")
    else:
        need(len(a) == 0, "no numbers here")
    asked += name in ("play", "turn", "winner", "show")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
