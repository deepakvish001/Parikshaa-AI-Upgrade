import json


def words(text):
    out, now = [], ""
    for ch in text.lower() + " ":
        if ch in " .,?!:;-/":
            if now:
                out.append(now)
            now = ""
        else:
            now += ch
    return out


for _ in range(int(input())):
    kept = []
    for q in json.loads(input()):
        w = words(q["text"])
        if not w:
            continue
        for k in kept:
            if k[0] == q["district"] and k[1] == w:
                k[3] += 1
                break
        else:
            kept.append([q["district"], w, q["id"], 1])
    print(json.dumps([{"id": k[2], "asked": k[3]} for k in kept], sort_keys=True))
