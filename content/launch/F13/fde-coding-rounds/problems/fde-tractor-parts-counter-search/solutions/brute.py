import json
import re


def words(text):
    return re.findall(r"[^\W_]+", text.lower())


def look(parts, query, limit):
    left, asked = list(parts), []
    for piece in query.lower().split(" "):
        if piece.startswith("fits:"):
            left = [p for p in left if any(m.lower() == piece[5:] for m in p["fits"])]
        elif piece.startswith("max:"):
            left = [p for p in left if p["price"] / 100 <= int(piece[4:])]
        elif piece.startswith("-"):
            for w in words(piece):
                left = [p for p in left if w not in words(p["name"] + " " + p["note"])]
        else:
            asked += words(piece)
    points = {p["code"]: 0 for p in left}
    for w in asked:
        for p in left:
            text = " " + " ".join(words(p["name"])) + " "
            if " " + w + " " in text:
                points[p["code"]] += 3
            elif " " + w in text:
                points[p["code"]] += 2
            elif " " + w in " " + " ".join(words(p["note"])):
                points[p["code"]] += 1
            else:
                points[p["code"]] -= 10 ** 6
    left = [p for p in left if points[p["code"]] >= 0]
    left.sort(key=lambda p: p["code"])
    left.sort(key=lambda p: p["price"])
    left.sort(key=lambda p: points[p["code"]], reverse=True)
    return {"found": len(left), "codes": [p["code"] for p in left][:limit]}


for _ in range(int(input())):
    c = json.loads(input())
    print(json.dumps([look(c["parts"], q, c["limit"]) for q in c["queries"]], sort_keys=True))
