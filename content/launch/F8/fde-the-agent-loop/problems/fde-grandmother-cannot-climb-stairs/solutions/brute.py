import json

BIG = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
DIGITS = "0123456789"


def codes(text):
    found, wall = [], BIG + BIG.lower() + DIGITS
    for i in range(len(text) - 6):
        c = text[i:i + 7]
        if c[0] in BIG and c[1] in BIG and c[2] == "-" and all(x in DIGITS for x in c[3:]):
            if (i == 0 or text[i - 1] not in wall) and (i + 7 == len(text) or text[i + 7] not in wall):
                found.append(c)
    return found


for _ in range(int(input())):
    case = json.loads(input())
    chat, words = case["chat"], 0
    for m in chat:
        words += len(m["text"].split())
    marks, open_tool = [], False
    for back, m in enumerate(reversed(chat)):
        recent = back < case["keep"] or open_tool
        open_tool = recent and m["from"] == "tool"
        marks.append("recent" if recent else "said" if m["from"] == "customer" else "old")
    marks.reverse()
    old = [m for m, k in zip(chat, marks) if k == "old"]
    calls = 0
    if words > case["limit"] and not (len(old) == 0 or len(old) == 1 and old[0]["from"] == "summary"):
        calls = 1
        text = " ".join(["Earlier:"] + [w for m in old for w in m["text"].split()[:case["words"]]])
        there, missing = codes(text), []
        for m in old:
            for c in codes(m["text"]):
                if c not in there + missing:
                    missing.append(c)
        if missing:
            text += " Refs: " + ", ".join(missing) + "."
        chat = [m for m, k in zip(chat, marks) if k == "said"] + [{"from": "summary", "text": text}] + [m for m, k in zip(chat, marks) if k == "recent"]
    print(json.dumps({"chat": chat, "summaries": calls}, sort_keys=True))
