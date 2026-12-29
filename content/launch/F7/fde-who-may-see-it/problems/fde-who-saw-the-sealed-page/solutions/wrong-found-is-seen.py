import sys
import json

sys.setrecursionlimit(5000)


def who_saw(trail, file, rev):
    answers = {x["id"]: x for x in trail if x["kind"] == "answer"}
    word = {}

    def carries(i):
        """2: yes, 1: unclear, 0: no."""
        if i not in answers:
            return 1
        if i not in word:
            a = answers[i]
            if file in a["found"] or any(f == file and r >= rev for f, r in a["sources"]):
                word[i] = 2
            else:
                word[i] = max((carries(u) for u in a["used"]), default=0)
        return word[i]

    first, doubt = {}, set()
    for x in trail:
        if x["kind"] == "open":
            level = 2 if x["file"] == file and x["rev"] >= rev else 0
            moment = (x["at"], 0, "file")
        else:
            level = carries(x["id"])
            moment = (x["at"], 1, x["id"])
        if level == 2:
            first[x["who"]] = min(first.get(x["who"], moment), moment)
        elif level == 1:
            doubt.add(x["who"])
    saw = [{"who": w, "at": m[0], "how": m[2]} for w, m in first.items()]
    saw.sort(key=lambda s: (s["at"], s["who"]))
    return {"saw": saw, "unclear": sorted(doubt - first.keys())}


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        print(json.dumps(who_saw(c["trail"], c["file"], c["rev"]), sort_keys=True))


main()
