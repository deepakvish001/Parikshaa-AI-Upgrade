import json

STRICT = ("off", "warn", "stop")


def rules_for(base, layers):
    rules = {n: {"level": r["level"], "words": list(r["words"])} for n, r in base.items()}
    refused = []
    for layer in layers:
        for name, wish in layer["rules"].items():
            if name not in base:
                refused.append([layer["name"], name, "unknown"])
                continue
            first, now = base[name], rules[name]
            if wish.get("level"):
                level = wish["level"] or first["level"]
                if first["locked"] and STRICT.index(level) < STRICT.index(first["level"]):
                    refused.append([layer["name"], name, "level"])
                else:
                    now["level"] = level
            for word in wish.get("drop", []):
                if first["locked"] and word in first["words"]:
                    refused.append([layer["name"], name, "word"])
                elif word in now["words"]:
                    now["words"].remove(word)
            for word in wish.get("add", []):
                if word not in now["words"]:
                    now["words"].append(word)
    return rules, refused


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        out = []
        for layers in c["customers"]:
            rules, refused = rules_for(c["base"], layers)
            shown = {n: {"level": r["level"], "words": sorted(r["words"])} for n, r in rules.items()}
            out.append({"rules": shown, "refused": refused})
        print(json.dumps(out, sort_keys=True))


main()
