import json


def numbers(text, offices):
    runs, gaps, cur, gap = [], [], "", ""
    for ch in text:
        if ch.isalnum():
            if not cur:
                gaps.append(gap)
                gap = ""
            cur += ch
        else:
            if cur:
                runs.append(cur)
                cur = ""
            gap += ch
    if cur:
        runs.append(cur)
    out = []
    digits = set("0123456789")
    for i in range(len(runs) - 2):
        a, b, c = runs[i:i + 3]
        if a.upper() not in offices or not a.isascii():
            continue
        if any(ch not in "/-." and not ch.isspace() for ch in gaps[i + 1] + gaps[i + 2]):
            continue
        if not (set(b) <= digits and len(b) <= 4 and set(c) <= digits):
            continue
        if len(c) == 2 or len(c) == 4 and c.startswith("20"):
            out.append(a.upper() + "/" + b.lstrip("0") + "/" + c[-2:])
    return out


def answer(case):
    asked = []
    for n in numbers(case["question"], case["offices"]):
        if n not in asked:
            asked.append(n)
    have = [c["number"] for c in case["circulars"]]
    own = [n for n in asked if n in have]
    mentions = []
    for c in case["circulars"]:
        if c["number"] in own:
            continue
        for n in numbers(c["text"], case["offices"]):
            if n in asked:
                mentions.append(c["number"])
                break
    return {"asked": asked, "own": own, "mentions": mentions, "unknown": [n for n in asked if n not in have]}


for _ in range(int(input())):
    print(json.dumps(answer(json.loads(input())), sort_keys=True))
