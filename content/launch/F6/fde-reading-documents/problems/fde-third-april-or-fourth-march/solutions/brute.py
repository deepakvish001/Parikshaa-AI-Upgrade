import json


def day(text, first):
    p = [x for x in text.replace("/", " ").replace("-", " ").replace(".", " ").split()]
    if len(p[0]) == 4:
        y, m, d = map(int, p)
    else:
        a, b, y = map(int, p)
        d, m = (a, b) if first == "day" else (b, a)
        if len(p[2]) == 2:
            y += 2000
    if not 1 <= m <= 12:
        return None
    long = [31, 29 if y % 4 == 0 and (y % 100 != 0 or y % 400 == 0) else 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1]
    return "%04d-%02d-%02d" % (y, m, d) if 1 <= d <= long else None


def number(text, dot, comma):
    whole, sign, part = text, "", ""
    if text.count(dot) > 1:
        return None
    if dot in text:
        whole, part = text.split(dot)
        if not part.isdigit() or len(part) > 3:
            return None
    groups = whole.split(comma)
    if not all(g.isdigit() for g in groups):
        return None
    if len(groups) > 1 and (len(groups[0]) > 3 or any(len(g) != 3 for g in groups[1:])):
        return None
    return int("".join(groups)) * 1000 + int((part + "000")[:3])


def settle(texts, ways):
    alive = []
    for way in ways:
        out = [way(x) for x in texts]
        if None not in out:
            alive.append(out)
    if not alive:
        return [None] * len(texts)
    return [a if a == b else None for a, b in zip(alive[0], alive[-1])]


for _ in range(int(input())):
    c = json.loads(input())

    def timely(first):
        def way(x):
            v = day(x, first)
            return v if v is not None and v <= c["received"] else None
        return way
    print(json.dumps({"dates": settle(c["dates"], [timely("day"), timely("month")]), "numbers": settle(c["numbers"], [lambda x: number(x, ".", ","), lambda x: number(x, ",", ".")])}, sort_keys=True))
