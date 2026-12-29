import json

DIGITS = "0123456789"


def whole(s):
    if s[:1] == "-":
        s = s[1:]
    return len(s) > 0 and all(ch in DIGITS for ch in s)


def ok(kind, s):
    if kind == "whole":
        return whole(s)
    if kind == "decimal":
        a, dot, b = s.partition(".")
        return whole(a) and (dot == "" or (b != "" and all(ch in DIGITS for ch in b)))
    if kind == "yesno":
        return s in [a + b + c for a in "yY" for b in "eE" for c in "sS"] + ["no", "No", "nO", "NO", "y", "Y", "n", "N"]
    if len(s) != 10 or any((ch == "-") if i not in (4, 7) else (ch != "-") for i, ch in enumerate(s)):
        return False
    if any(ch not in DIGITS + "-" for ch in s):
        return False
    y, m, d = int(s[:4]), int(s[5:7]), int(s[8:])
    if y < 1 or m < 1 or m > 12 or d < 1:
        return False
    leap = y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)
    return d <= [31, 29 if leap else 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1]


for _ in range(int(input())):
    case = json.loads(input())
    out = []
    for col in case["types"]:
        cells = [(row.get(col) or "").strip() for row in case["rows"]]
        cells = [c for c in cells if c != ""]
        bad = [c for c in cells if not ok(case["types"][col], c)]
        firsts = [c for i, c in enumerate(bad) if c not in bad[:i]]
        if bad:
            out.append([col, len(cells), len(bad), firsts[:3]])
    out.sort(key=lambda e: e[0])
    out.sort(key=lambda e: e[2], reverse=True)
    print(json.dumps(out))
