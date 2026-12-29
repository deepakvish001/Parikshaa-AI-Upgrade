import json


def good(v):
    lines, sub, fre, dis, tot = v[:-4], *v[-4:]
    total = 0
    for i in range(0, len(lines), 3):
        if lines[i] * lines[i + 1] != lines[i + 2]:
            return False
        total += lines[i + 2]
    return total == sub and sub + fre == tot + dis


for _ in range(int(input())):
    inv = json.loads(input())
    names, v = [], []
    for no, row in enumerate(inv["lines"], 1):
        for f in ("qty", "price", "amount"):
            names.append((no, f))
            v.append(row[f])
    for f in ("subtotal", "freight", "discount", "total"):
        names.append((0, f))
        v.append(inv[f])
    fixes = []
    ok = good(v)
    if not ok:
        for i, x in enumerate(v):
            s = str(x)
            for at in range(len(s)):
                for d in "0123456789":
                    if d == s[at] or (d == "0" and at == 0 and len(s) > 1):
                        continue
                    y = int(s[:at] + d + s[at + 1:])
                    if good(v[:i] + [y] + v[i + 1:]):
                        fixes.append((names[i], y))
    fixes.sort()
    print(json.dumps({"ok": ok, "fixes": [{"line": n[0], "field": n[1], "value": y} for n, y in fixes]}, sort_keys=True))
