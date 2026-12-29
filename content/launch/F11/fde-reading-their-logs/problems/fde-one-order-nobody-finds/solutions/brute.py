import json
import re


def ids(text):
    head = re.match(r"(.*?) msg=", text).group(1)
    return {k: v for k, v in re.findall(r" (ref|order|exch)=(\S*)", head)}


def trail(case):
    known = {("ref", case["ref"])}
    grew = True
    while grew:
        grew = False
        for text in case["lines"]:
            have = ids(text)
            for a, b in (("ref", "order"), ("order", "exch")):
                if a in have and b in have and (a, have[a]) in known and (b, have[b]) not in known:
                    known.add((b, have[b]))
                    grew = True
    mine = [k for k, text in enumerate(case["lines"]) if known & set(ids(text).items())]
    if not mine:
        return {"lines": [], "system": None, "last": None}
    end = case["lines"][mine[-1]]
    return {"lines": [k + 1 for k in mine], "system": end.split(" ")[1], "last": end[end.index(" msg=") + 5:]}


for _ in range(int(input())):
    print(json.dumps(trail(json.loads(input())), sort_keys=True))
