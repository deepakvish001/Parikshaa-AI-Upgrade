import json
import re

SMALL = set("a an the is are was be been of to in on at for and or by with from as it this that these they you your he she his her must may can will has have".split())
NO = {"not", "no", "never", "cannot", "without"}


def pieces(text):
    return [x.replace(",", "") for x in re.findall(r"[0-9][0-9,]*(?:\.[0-9]+)?|[^\W\d_]+", text.lower())]


def stands(sentence, source):
    a, b = pieces(sentence), pieces(source)
    if any(x in NO for x in a) != any(x in NO for x in b):
        return False
    if any(x[0].isdigit() and x not in b for x in a):
        return False
    mine = {x for x in a if not x[0].isdigit() and x not in SMALL and x not in NO}
    found = sum(1 for x in mine if x in b)
    return found * 100 >= NEED * len(mine)


for _ in range(int(input())):
    case = json.loads(input())
    ss, sources, NEED = case["sentences"], case["sources"], case["need"]
    good = []
    for i, s in enumerate(ss):
        marks = next((x["marks"] for x in ss[i:] if x["marks"]), [])
        good.append([k for j, k in enumerate(marks) if k not in marks[:j] and 0 < k <= len(sources) and stands(s["text"], sources[k - 1])])
    gone = {i for i in range(len(ss)) if not good[i]}
    while True:
        more = {i for i in range(1, len(ss)) if i not in gone and i - 1 in gone and (pieces(ss[i]["text"]) or [""])[0] in ("it", "this", "that", "these", "they")}
        if not more:
            break
        gone |= more
    kept = [{"text": ss[i]["text"], "marks": good[i]} for i in range(len(ss)) if i not in gone]
    print(json.dumps({"kept": kept, "dropped": sorted(gone)}, sort_keys=True))
