import json


def words(line):
    out, now = [], ""
    for c in line.lower() + " ":
        if c.isalnum():
            now += c
        elif now:
            out.append(now)
            now = ""
    return out


def title_in(line, titles):
    have, best = words(line), None
    for at in range(len(have)):
        for kind, phrases in titles.items():
            for phrase in phrases:
                want = phrase.split(" ")
                if have[at:at + len(want)] == want and (best is None or len(phrase) > best[0]):
                    best = (len(phrase), kind)
    return best and best[1]


for _ in range(int(input())):
    case = json.loads(input())
    out = []
    for page in case["pages"]:
        head = [x for x in page if x.strip() != ""][:3]
        found = [k for k in (title_in(x, case["titles"]) for x in head) if k]
        out.append(found[0] if found else out[-1] if out else "unknown")
    print(json.dumps(out, sort_keys=True))
