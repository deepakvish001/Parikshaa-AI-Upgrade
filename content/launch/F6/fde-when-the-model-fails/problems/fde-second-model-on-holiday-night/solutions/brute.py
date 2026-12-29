import json
from itertools import groupby


def build(case):
    whole = [(who, "\n".join(x["text"] for x in part)) for who, part in groupby(case["turns"], key=lambda x: x["who"])]
    for start in range(len(whole)):
        rest = whole[start:]
        size = sum(len(text.split()) for _, text in rest) + len(case["system"].split())
        if rest[0][0] == "passenger" and size <= case["room"]:
            out = [{"role": "user" if who == "passenger" else "model", "content": text} for who, text in rest]
            out[0]["content"] = case["system"] + "\n\n" + out[0]["content"]
            return out
    return None


for _ in range(int(input())):
    case = json.loads(input())
    heard = [case["main"].get("error")]
    text, by, sent = case["main"].get("text"), "main", None
    if heard[0] in ("busy", "down", "timeout", "key", "quota"):
        sent = build(case)
        if sent is None:
            heard.append("too_long")
        else:
            heard.append(case["second"].get("error"))
            text, by = case["second"].get("text"), "second"
    print(json.dumps({"text": text, "by": by if text is not None else None, "why": heard[-1], "alert": "key" in heard or "quota" in heard, "sent": sent}, sort_keys=True))
