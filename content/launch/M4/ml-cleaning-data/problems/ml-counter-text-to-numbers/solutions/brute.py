import sys


def plain(s):
    sign = 1
    if s[:1] == "-":
        sign, s = -1, s[1:]
    whole, after, seen_point = 0, "", False
    before = 0
    for ch in s:
        if ch == ".":
            if seen_point:
                return None
            seen_point = True
        elif ch in "0123456789":
            if seen_point:
                after += ch
            else:
                before += 1
                whole = whole * 10 + "0123456789".index(ch)
        else:
            return None
    if before == 0 or (seen_point and after == ""):
        return None
    return sign * (whole * 1000 + int((after + "000")[:3]))


def one(s):
    s = s.lower().strip(" ")
    if s in ("", "n/a", "na", "nil", "-"):
        return None
    sign, times = 1, 1
    if len(s) >= 2 and s[0] == "(" and s[-1] == ")":
        sign, s = -1, s[1:-1].strip(" ")
    for start in ("rs.", "rs"):
        if s.startswith(start):
            s = s[len(start):].strip(" ")
            break
    for end, by in (("lakh", 100000), ("k", 1000)):
        if s.endswith(end):
            s, times = s[:-len(end)].strip(" "), by
            break
    value = plain("".join(ch for ch in s if ch != ","))
    return None if value is None else sign * times * value


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        n = int(rows[at])
        texts = [r[1:-1] for r in rows[at + 1:at + 1 + n]]
        at += 1 + n
        out = []
        for s in texts:
            v = one(s)
            out.append("missing" if v is None else "%.4f" % (v / 1000))
        print(" ".join(out))


main()
