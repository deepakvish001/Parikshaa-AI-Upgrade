import json

EDGE = ".,;:!?()[]\"'“”‘’…"


def cut(text):
    out, i = [], 0
    while i < len(text):
        if text[i] in " \n":
            i += 1
            continue
        j = i
        while j < len(text) and text[j] not in " \n":
            j += 1
        a, b = i, j
        while a < b and text[a] in EDGE:
            a += 1
        while b > a and text[b - 1] in EDGE:
            b -= 1
        if a < b:
            out.append((a, b))
        i = j
    return out


def place(source, quote, least):
    spans = cut(source)
    row = "|" + "".join(source[a:b].lower() + "|" for a, b in spans)
    parts = []
    for part in quote.replace("…", "...").split("..."):
        ws = [part[a:b].lower() for a, b in cut(part)]
        if ws:
            parts.append(ws)
    if sum(len(p) for p in parts) < least:
        return None
    at, first, last = 0, None, None
    for p in parts:
        found = row.find("|" + "|".join(p) + "|", at)
        if found < 0:
            return None
        k = row[:found].count("|")
        first = k if first is None else first
        last = k + len(p) - 1
        at = found + len("|" + "|".join(p))
    return [spans[first][0], spans[last][1]]


for _ in range(int(input())):
    case = json.loads(input())
    got = place(case["source"], case["quote"], case["least"])
    print(json.dumps({"place": got, "shown": got and case["source"][got[0]:got[1]]}, sort_keys=True))
