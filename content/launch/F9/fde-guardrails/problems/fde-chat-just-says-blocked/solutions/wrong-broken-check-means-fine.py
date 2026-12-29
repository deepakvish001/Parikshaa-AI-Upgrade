import json


def tell_member(results, texts, lang, ref):
    names = [r["check"] if r["check"] in texts else "other" for r in results if r["verdict"] == "stop"]
    if names:
        name = min(names, key=lambda x: texts[x]["rank"])
    elif results and all(r["verdict"] == "error" for r in results):
        name = "busy"
    else:
        return None
    say = texts[name]["say"]
    return (say.get(lang) or say["en"]).replace("{ref}", ref)


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        print(json.dumps({"say": tell_member(c["results"], c["texts"], c["lang"], c["ref"])}, sort_keys=True))


main()
