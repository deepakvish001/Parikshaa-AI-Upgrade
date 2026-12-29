import json


def say(case):
    texts, line = case["texts"], []
    for place, r in enumerate(case["results"]):
        if r["verdict"] == "stop":
            entry = texts[r["check"]] if r["check"] in texts else texts["other"]
            line.append((0, entry["rank"], place, entry["say"]))
        elif r["verdict"] == "error":
            line.append((1, 0, place, texts["busy"]["say"]))
    if not line:
        return None
    line.sort(key=lambda x: x[:3])
    says = line[0][3]
    text = says["en"]
    if case["lang"] in says and says[case["lang"]] != "":
        text = says[case["lang"]]
    return case["ref"].join(text.split("{ref}"))


for _ in range(int(input())):
    print(json.dumps({"say": say(json.loads(input()))}))
