import json
import sys


class Loop(Exception):
    pass


def main():
    data = sys.stdin.read().split("\n")
    n, q = map(int, data[0].split())
    rows = [data[1 + i].split() for i in range(n)]
    opened = set()

    def quote(s):
        return json.dumps(s, ensure_ascii=False)

    def plain(tok):
        if tok in ("u", "x"):
            return None
        if tok in ("z", "nan", "inf"):
            return "null"
        if tok == "t":
            return "true"
        if tok == "f":
            return "false"
        if tok == "neg0":
            return "0"
        if tok[0] == "s":
            return quote(tok[1:])
        number = float(tok[1:])
        return str(int(number)) if number == int(number) else repr(number)

    def write(key, tok):
        if tok[0] != "@":
            return plain(tok)
        i = int(tok[1:])
        r = rows[i]
        if r[0] == "w":
            return quote("at:" + key)
        if r[0] == "j":
            tok = r[1]
            if tok[0] != "@":
                return plain(tok)
            i = int(tok[1:])
            r = rows[i]
        return body(i, r)

    def body(i, r):
        if i in opened:
            raise Loop()
        opened.add(i)
        if r[0] == "a":
            items = []
            for j in range(int(r[1])):
                piece = write(str(j), r[2 + j])
                items.append("null" if piece is None else piece)
            text = "[" + ",".join(items) + "]"
        else:
            parts = []
            count = int(r[1]) if r[0] == "o" else 0
            for j in range(count):
                k = r[2 + 2 * j]
                piece = write(k, r[3 + 2 * j])
                if piece is not None:
                    parts.append(quote(k) + ":" + piece)
            text = "{" + ",".join(parts) + "}"
        opened.discard(i)
        return text

    for tok in data[n + 1].split()[:q]:
        opened.clear()
        try:
            result = write("", tok)
            print("undefined" if result is None else result)
        except Loop:
            print("circular")


main()
