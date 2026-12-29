import json
import re

SMALL = set("a an the is are was be been of to in on at for and or by with from as it this that these they you your he she his her must may can will has have".split())
NO = {"not", "no", "never", "cannot", "without"}
POINTING = {"it", "this", "that", "these", "they"}


def facts(text):
    """What a text says, as far as a program can see it."""
    found = [x.replace(",", "") for x in re.findall(r"[0-9][0-9,]*(?:\.[0-9]+)?|[^\W\d_]+", text.lower())]
    return {
        "words": {x for x in found if not x[0].isdigit() and x not in SMALL and x not in NO},
        "numbers": {x for x in found if x[0].isdigit()},
        "no": any(x in NO for x in found),
        "points": bool(found) and found[0] in POINTING,
    }


def keep_supported(sentences, sources, need, facts):
    # TODO: marks, support, and what a dropped sentence takes with it
    return {"kept": [dict(s) for s in sentences], "dropped": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(keep_supported(case["sentences"], case["sources"], case["need"], facts), sort_keys=True))


main()
