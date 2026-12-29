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
    known = [facts(text) for text in sources]

    def supports(source, says):
        common = len(says["words"] & source["words"])
        return says["numbers"] <= source["numbers"] and says["no"] == source["no"] and 100 * common >= need * len(says["words"])

    marks, later = [], []
    for s in reversed(sentences):
        later = s["marks"] or later
        marks.append(later)
    marks.reverse()

    kept, dropped, lost = [], [], False
    for i, s in enumerate(sentences):
        says = facts(s["text"])
        real = [k for k in dict.fromkeys(marks[i]) if 1 <= k <= len(known)]
        pot = {"words": set(), "numbers": set(), "no": any(known[k - 1]["no"] for k in real)}
        for k in real:
            pot["words"] |= known[k - 1]["words"]
            pot["numbers"] |= known[k - 1]["numbers"]
        good = [k for k in real if supports(known[k - 1], says)] or (real if real and supports(pot, says) else [])
        lost = not good or (says["points"] and lost)
        if lost:
            dropped.append(i)
        else:
            kept.append({"text": s["text"], "marks": good})
    return {"kept": kept, "dropped": dropped}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(keep_supported(case["sentences"], case["sources"], case["need"], facts), sort_keys=True))


main()
