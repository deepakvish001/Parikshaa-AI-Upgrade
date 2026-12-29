import json
import zlib


def picture(kind, inputs, ink):
    if kind == "initials":
        text = "".join(x[:1] for x in inputs)
    elif kind == "line":
        text = " & ".join(inputs)[:40]
    elif kind == "caps":
        text = " ".join(inputs).upper()[:40]
    else:
        text = "#%05d" % (zlib.crc32("|".join(inputs).encode()) % 100000)
    return text if ink is None else text + " in " + ink


def season(case):
    words, ink, made, rounds = dict(case["words"]), case["ink"], [], []
    for change in [{}] + case["changes"]:
        words.update(change.get("words", {}))
        ink = change.get("ink", ink)
        known = dict(words)
        while any(name not in known for name in case["parts"]):
            for name, part in case["parts"].items():
                if name in known or any(s not in known for s in part["of"]):
                    continue
                wish = [part["kind"], [known[s] for s in part["of"]], ink if part["ink"] else None]
                if wish not in made:
                    made.append(wish)
                known[name] = picture(*wish)
        rounds.append({name: known[name] for name in case["parts"]})
    return {"rounds": rounds, "drawings": len(made), "again": 0}


for _ in range(int(input())):
    print(json.dumps(season(json.loads(input())), sort_keys=True))
