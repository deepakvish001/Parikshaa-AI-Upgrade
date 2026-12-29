import json

STRICT = ("off", "warn", "stop")


def rules_for(base, layers):
    # TODO: apply the layers to a copy of the base and note what is refused
    return {n: {"level": r["level"], "words": list(r["words"])} for n, r in base.items()}, []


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
