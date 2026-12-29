import json
import re

QUOTED = re.compile(r'"((?:[^"]|"")*)"(?=,|\r?\n|\Z)')
PLAIN = re.compile(r"[^,\r\n]*")
END = re.compile(r"\r?\n|\Z")


def cells_from(text, at):
    cells = []
    while True:
        if text[at:at + 1] == '"':
            m = QUOTED.match(text, at)
            if m is None:
                return at, None
            cells.append(m.group(1).replace('""', '"'))
        else:
            m = PLAIN.match(text, at)
            cells.append(m.group())
        at = m.end()
        if text[at:at + 1] != ",":
            return END.match(text, at).end(), cells
        at += 1


def register(text):
    records, at = [], 0
    while at < len(text):
        begin = at
        at, cells = cells_from(text, at)
        if cells is None:
            return records, 1 + text[:at].count("\n")
        if text[begin:at].strip("\r\n") != "":
            records.append([1 + text[:begin].count("\n"), cells])
    return records, None


for _ in range(int(input())):
    records, open_line = register(json.loads(input())["text"])
    print(json.dumps({"records": records, "open_line": open_line}, sort_keys=True))
