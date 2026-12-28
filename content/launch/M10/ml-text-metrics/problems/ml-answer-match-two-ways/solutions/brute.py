import sys


def clean(text):
    kept = ""
    for ch in text:
        if "A" <= ch <= "Z":
            ch = chr(ord(ch) + 32)
        if "a" <= ch <= "z" or "0" <= ch <= "9" or ch == " ":
            kept += ch
    return [w for w in kept.split(" ") if w not in ("", "a", "an", "the")]


def match_scores(answer, accepted):
    exact, best = 0, 0.0
    mine = clean(answer)
    for text in accepted:
        gold = clean(text)
        if mine == gold:
            exact, best = 1, 1.0
            continue
        left = list(gold)
        common = 0
        for w in mine:
            if w in left:
                left.remove(w)
                common += 1
        if common:
            best = max(best, 2.0 * common / (len(mine) + len(gold)))
    return exact, best


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        k = int(rows[at])
        exact, f1 = match_scores(rows[at + 1], rows[at + 2:at + 2 + k])
        at += 2 + k
        print("%d %.6f" % (exact, f1))


main()
