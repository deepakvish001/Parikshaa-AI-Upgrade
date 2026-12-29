import json
import re


def decide(reply, phrases):
    if reply["stop"] == "refused":
        return {"do": "person"}
    text = reply.get("text")
    if text is None or re.search(r"[^\W_]", text) is None:
        return {"do": "again"}
    first = re.split(r"[.!?\n\r]", text.lstrip(), maxsplit=1)[0].lower()
    first = "".join("'" if c == "\u2019" else c for c in first)
    for p in phrases:
        for i in range(len(first)):
            if first[i:i + len(p)] == p:
                return {"do": "person"}
    return {"do": "show", "text": text.strip()}


for _ in range(int(input())):
    case = json.loads(input())
    print(json.dumps([decide(r, case["phrases"]) for r in case["replies"]], sort_keys=True))
