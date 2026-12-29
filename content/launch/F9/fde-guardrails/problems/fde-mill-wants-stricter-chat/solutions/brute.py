import json

RANK = {"off": 0, "warn": 1, "stop": 2}


def one(name, rule, layers, refused):
    levels = [rule["level"]]
    words = dict.fromkeys(rule["words"])
    for a, layer in enumerate(layers):
        for b, (wanted, wish) in enumerate(layer["rules"].items()):
            if wanted != name:
                continue
            if "level" in wish:
                new = rule["level"] if wish["level"] is None else wish["level"]
                if rule["locked"] and RANK[new] < RANK[rule["level"]]:
                    refused.append(((a, b, 0), [layer["name"], name, "level"]))
                else:
                    levels.append(new)
            for k, w in enumerate(wish.get("drop", [])):
                if rule["locked"] and w in rule["words"]:
                    refused.append(((a, b, 1 + k), [layer["name"], name, "word"]))
                else:
                    words.pop(w, None)
            words.update(dict.fromkeys(wish.get("add", [])))
    return {"level": levels[-1], "words": sorted(words)}


for _ in range(int(input())):
    c = json.loads(input())
    out = []
    for layers in c["customers"]:
        refused = []
        rules = {n: one(n, r, layers, refused) for n, r in c["base"].items()}
        for a, layer in enumerate(layers):
            for b, n in enumerate(layer["rules"]):
                if n not in c["base"]:
                    refused.append(((a, b, 0), [layer["name"], n, "unknown"]))
        refused.sort(key=lambda x: x[0])
        out.append({"rules": rules, "refused": [r for _, r in refused]})
    print(json.dumps(out, sort_keys=True))
