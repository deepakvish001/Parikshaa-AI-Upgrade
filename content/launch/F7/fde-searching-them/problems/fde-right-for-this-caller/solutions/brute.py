import json


def ok(r, c):
    if c["scheme"] is not None and r["scheme"] != c["scheme"]:
        return False
    if r["districts"]:
        if c["district"] is None or c["district"] not in r["districts"]:
            return False
    if c["day"] < r["start"]:
        return False
    return r["end"] is None or not c["day"] > r["end"]


def answer(case):
    c, shown, seen = case["caller"], [], set()
    for r in sorted(case["rows"], key=lambda r: (-r["score"], r["order"])):
        if r["order"] in seen or not ok(r, c):
            continue
        seen.add(r["order"])
        texts = {x["lang"]: x["id"] for x in case["rows"] if x["order"] == r["order"] and ok(x, c)}
        for lang in [c["lang"], "en", min(texts)]:
            if lang in texts:
                shown.append(texts[lang])
                break
    return shown[:case["k"]]


for _ in range(int(input())):
    print(json.dumps(answer(json.loads(input()))))
