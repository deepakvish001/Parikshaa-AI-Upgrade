import json


def answer(person, question, find, model, saved, k):
    if question in saved:
        return saved[question]
    names = {person["name"], *person["groups"]}
    parts = [p for p in find(question) if names & set(p["readers"])][:k]
    text = model(question, parts) if parts else "No file found"
    saved[question] = text
    return text


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        parts = {p["id"]: p for p in c["parts"]}
        calls, replies, saved = [], [], {}

        def find(question):
            return [dict(parts[i], readers=list(parts[i]["readers"])) for i in c["finds"].get(question, [])]

        def model(question, given):
            calls.append(question)
            return "answer %d from %s" % (len(calls), ", ".join("%s.%d" % (p["id"], p["rev"]) for p in given))

        for s in c["steps"]:
            if "edit" in s:
                parts[s["edit"]]["rev"] += 1
                parts[s["edit"]]["text"] += " (changed)"
            elif "share" in s:
                parts[s["share"]]["readers"] = s["readers"]
            else:
                person = {"name": s["who"], "groups": list(c["people"][s["who"]])}
                replies.append(answer(person, s["ask"], find, model, saved, c["k"]))
        print(json.dumps({"calls": len(calls), "replies": replies}, sort_keys=True))


main()
