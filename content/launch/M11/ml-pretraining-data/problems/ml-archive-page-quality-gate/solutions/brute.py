import sys


def page_verdict(lines):
    words = []
    for ln in lines:
        cur = ""
        for ch in ln:
            if ch == " ":
                if cur:
                    words.append(cur)
                cur = ""
            else:
                cur += ch
        if cur:
            words.append(cur)
    w = len(words)
    if w < 10:
        return "short"
    c = 0
    for x in words:
        c += len(x)
    if c < 3 * w or c > 10 * w:
        return "word-length"
    s = 0
    for x in words:
        for ch in x:
            if not (("a" <= ch <= "z") or ("A" <= ch <= "Z") or ("0" <= ch <= "9")):
                s += 1
    if 5 * s > c:
        return "symbols"
    e = 0
    for ln in lines:
        if len(ln) >= 3 and ln[len(ln) - 3:] == "...":
            e += 1
    if 10 * e > 3 * len(lines):
        return "ellipsis"
    r = 0
    for i in range(len(lines)):
        for j in range(i):
            if lines[j] == lines[i]:
                r += 1
                break
    if 4 * r > len(lines):
        return "repeats"
    return "keep"


def main():
    data = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(data[0])):
        m = int(data[at])
        print(page_verdict(data[at + 1:at + 1 + m]))
        at += 1 + m


main()
