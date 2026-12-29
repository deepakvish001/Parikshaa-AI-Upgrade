import json


def keep_one(questions):
    seen = {}
    for q in questions:
        text = q["text"].lower()
        for mark in ".,?!:;-/":
            text = text.replace(mark, " ")
        words = text.split()
        if not words:
            continue
        key = (q["district"], " ".join(words))
        if key in seen:
            seen[key]["asked"] += 1
        else:
            seen[key] = {"id": q["id"], "asked": 1}
    return list(seen.values())


def main():
    for _ in range(int(input())):
        print(json.dumps(keep_one(json.loads(input())), sort_keys=True))


main()
