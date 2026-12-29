import json


def settle(question, experts, senior):
    said = {v["who"]: v["label"] for v in question["votes"] if v["label"] != "unsure"}
    times = {}
    for label in said.values():
        times[label] = times.get(label, 0) + 1
    for label, n in times.items():
        if len(said) >= 2 and n > 1 and list(times.values()).count(n) == 1 and n == max(times.values()):
            return {"label": label, "how": "majority"}
    expert = experts.get(question["crop"])
    if expert in said:
        return {"label": said[expert], "how": "expert"}
    if senior in said:
        return {"label": said[senior], "how": "senior"}
    return {"label": None, "how": "open"}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        out = []
        for question in case["questions"]:
            got = settle(question, case["experts"], case["senior"])
            out.append({"q": question["q"], "label": got["label"], "how": got["how"]})
        print(json.dumps(out, sort_keys=True))


main()
