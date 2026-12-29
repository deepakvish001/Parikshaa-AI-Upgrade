import json
import re


def ws(text):
    return re.findall(r"[0-9]+|[^\W\d_]+", text.lower().replace(",", ""))


def nums(text):
    return sorted({w for w in ws(text) if w[0].isdigit()})


def judge(a, given):
    if a is None:
        return "none"
    if a["source"] not in given:
        return "source"
    if not ws(a["quote"]) or (" " + " ".join(ws(a["quote"])) + " ") not in (" " + " ".join(ws(given[a["source"]])) + " "):
        return "quote"
    return "number" if any(x not in nums(a["quote"]) for x in nums(a["answer"])) else ""


for _ in range(int(input())):
    c = json.loads(input())
    given = {p["id"]: p["text"] for p in c["passages"] if p["score"] >= c["floor"]}
    ids = [p["id"] for p in c["passages"] if p["id"] in given]
    row = [c["model"][min(i, len(c["model"]) - 1)] for i in range(c["tries"])]
    marks = [judge(a, given) for a in row]
    result, calls = {"office": "nothing found"}, 0
    if ids:
        proved = [i for i in range(len(row)) if marks[i] == ""]
        ends = []
        if "none" in marks:
            ends.append((marks.index("none") + 1, {"office": "not known"}))
        odd = [i for i in proved if nums(row[i]["answer"]) != nums(row[proved[0]]["answer"])]
        if odd:
            ends.append((odd[0] + 1, {"office": "two answers"}))
        if len(proved) >= c["need"]:
            ends.append((proved[c["need"] - 1] + 1, {k: row[proved[0]][k] for k in ("answer", "source")}))
        bad = [i for i in range(len(row)) if marks[i] not in ("", "none")]
        spare = c["tries"] - c["need"]
        if len(bad) > spare:
            ends.append((bad[spare] + 1, {"office": "not proved"}))
        calls, result = min(ends, key=lambda e: e[0])
    notes = [""] + marks
    print(json.dumps({"result": result, "asked": [[notes[i], ids] for i in range(calls)]}, sort_keys=True))
