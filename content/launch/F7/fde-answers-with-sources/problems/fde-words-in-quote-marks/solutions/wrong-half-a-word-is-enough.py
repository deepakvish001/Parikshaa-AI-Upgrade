import json
import re

EDGE = ".,;:!?()[]\"'“”‘’…"


def find_quote(source, quote, least):
    def words(text):
        out = []
        for m in re.finditer(r"\S+", text):
            bare = m.group().strip(EDGE)
            if bare:
                start = m.start() + len(m.group()) - len(m.group().lstrip(EDGE))
                out.append((bare.lower(), start, start + len(bare)))
        return out

    have = words(source)
    parts = [[w for w, _, _ in words(p)] for p in quote.replace("…", "...").split("...")]
    parts = [p for p in parts if p]
    if sum(len(p) for p in parts) < least:
        return None
    at, first = 0, None
    for part in parts:
        while not " ".join(w for w, _, _ in have[at:at + len(part)]).startswith(" ".join(part)):
            at += 1
            if at + len(part) > len(have):
                return None
        if first is None:
            first = at
        at += len(part)
    return [have[first][1], have[at - 1][2]]


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        place = find_quote(case["source"], case["quote"], case["least"])
        shown = None if place is None else case["source"][place[0]:place[1]]
        print(json.dumps({"place": place, "shown": shown}, sort_keys=True))


main()
