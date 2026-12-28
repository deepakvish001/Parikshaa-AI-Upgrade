import sys
import re
import unicodedata

MARKS = "".join(chr(c) for c in range(0x900, 0x980) if unicodedata.category(chr(c)) in ("Mn", "Mc"))
LETTER = re.compile("(?s:.)(?:[" + MARKS + "\u200c]|(?<=\u094d)[\u0915-\u0939\u0958-\u095f])*")


def fit_on_board(name, w):
    letters = LETTER.findall(name)
    if len(letters) <= w:
        return len(letters), name
    return len(letters), "".join(letters[:w - 1]) + "."


def main():
    rows = sys.stdin.read().split("\n")
    for i in range(int(rows[0])):
        w = int(rows[1 + 2 * i])
        name = "".join(chr(int(x, 16)) for x in rows[2 + 2 * i].split())
        many, text = fit_on_board(name, w)
        print(many)
        print(" ".join("%04X" % ord(c) for c in text))


main()
