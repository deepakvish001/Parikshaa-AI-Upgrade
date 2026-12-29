import json
import unicodedata


def tidy(text):
    out = []
    for ch in unicodedata.normalize("NFKC", text).lower():
        if ch.isspace():
            if out and out[-1] != " ":
                out.append(" ")
        else:
            out.append(ch)
    while out and out[-1] in " .,;:":
        out.pop()
    return "".join(out)


for _ in range(int(input())):
    right, wrong, rescued = 0, [], []
    for a in json.loads(input())["answers"]:
        text = "" if a["read"] is None else tidy(a["read"])
        ok = saved = False
        if len(a["accepted"]) == 0:
            ok = len(text) == 0
        else:
            for one in a["accepted"]:
                if text != "" and tidy(one) == text:
                    ok = True
            saved = ok
            for one in a["accepted"]:
                if one == a["read"]:
                    saved = False
        if ok:
            right += 1
            if saved:
                rescued.append(a["id"])
        else:
            wrong.append(a["id"])
    print(json.dumps({"right": right, "wrong": wrong, "rescued": rescued}, sort_keys=True))
