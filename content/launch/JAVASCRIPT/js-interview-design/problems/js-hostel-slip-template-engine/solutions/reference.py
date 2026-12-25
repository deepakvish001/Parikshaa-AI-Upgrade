import re
import sys

NAME = "[a-z][a-z0-9]*"


def main():
    rows = sys.stdin.read().split("\n")
    k = int(rows[0])
    values = {}
    for row in rows[1:1 + k]:
        path, _, value = row.partition(" ")
        if re.fullmatch("-?(0|[1-9][0-9]{0,8})", value):
            value = str(int(value))
        values[path] = value
    t = int(rows[1 + k])

    def fill(match):
        pieces = [p.strip(" ") for p in match.group(1).split("|")]
        if not re.fullmatch(f"{NAME}(\\.{NAME})*", pieces[0]):
            return match.group(0)
        for f in pieces[1:]:
            if not re.fullmatch("upper|lower|pad:[0-9]{1,2}|or:[A-Za-z0-9]+", f):
                return match.group(0)
        text = values.get(pieces[0], "")
        for f in pieces[1:]:
            if f == "upper":
                text = text.upper()
            elif f == "lower":
                text = text.lower()
            elif f.startswith("pad:"):
                width = int(f[4:])
                text = text + "." * (width - len(text))
            elif text == "":
                text = f[3:]
        return text

    for row in rows[2 + k:2 + k + t]:
        print(re.sub(r"\{\{([^{}]*)\}\}", fill, row))


main()
