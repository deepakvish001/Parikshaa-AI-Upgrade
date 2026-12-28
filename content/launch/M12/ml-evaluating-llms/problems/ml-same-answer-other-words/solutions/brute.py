import sys


def words_of(text, fillers):
    out, now = [], ""
    for ch in text + " ":
        if "A" <= ch <= "Z":
            ch = chr(ord(ch) + 32)
        if "a" <= ch <= "z" or "0" <= ch <= "9":
            now += ch
        else:
            if now and now not in fillers:
                out.append(now)
            now = ""
    return out


def grade(reply, rights, fillers):
    mine = words_of(reply, fillers)
    strict, kind = 0, 0.0
    for right in rights:
        left = words_of(right, fillers)
        size = len(left)
        if left == mine:
            strict, kind = 1, 1.0
            continue
        shared = 0
        for w in mine:
            if w in left:
                left.remove(w)
                shared += 1
        if shared:
            p, r = shared / len(mine), shared / size
            kind = max(kind, 2 * p * r / (p + r))
    return strict, kind


def main():
    rows = sys.stdin.read().split("\n")
    at, a, b, t = 1, 0, 0.0, int(rows[0])
    for _ in range(t):
        r = int(rows[at])
        texts = [x[1:] for x in rows[at + 1:at + 3 + r]]
        at += 3 + r
        strict, kind = grade(texts[1], texts[2:], set(texts[0].split()))
        a += strict
        b += kind
        print("%d %.6f" % (strict, kind))
    print("%.6f %.6f" % (a / t, b / t))


main()
