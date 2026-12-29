import json
import re


def neat(text):
    return re.sub(r"[ \n]+", " ", text).strip(" ").translate({91: 40, 93: 41})


for _ in range(int(input())):
    case = json.loads(input())
    texts = [neat(p["text"]) for p in case["passages"]]
    good = [i for i in range(len(texts)) if texts[i] != "" and texts[i] not in texts[:i]][:case["limit"]]
    out = "Sources:\n"
    for place in range(len(good)):
        p = case["passages"][good[place]]
        out += "[%d] %s, page %d: %s\n" % (place + 1, neat(p["title"]), p["page"], texts[good[place]])
    out += "\nQuestion: " + neat(case["question"])
    print(json.dumps({"prompt": out if good else None, "sources": [case["passages"][i]["id"] for i in good]}, sort_keys=True))
