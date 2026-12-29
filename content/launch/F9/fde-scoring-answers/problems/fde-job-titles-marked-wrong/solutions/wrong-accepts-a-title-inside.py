import json
import unicodedata


def mark_titles(answers):
    def clean(text):
        text = unicodedata.normalize("NFKC", text or "").lower()
        return " ".join(text.split()).rstrip(" .,;:")

    right, wrong, rescued = 0, [], []
    for a in answers:
        got = clean(a["read"])
        if a["accepted"]:
            ok = any(clean(x) in got for x in a["accepted"])
        else:
            ok = got == ""
        if not ok:
            wrong.append(a["id"])
            continue
        right += 1
        if a["accepted"] and a["read"] not in a["accepted"]:
            rescued.append(a["id"])
    return {"right": right, "wrong": wrong, "rescued": rescued}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(mark_titles(case["answers"]), sort_keys=True))


main()
