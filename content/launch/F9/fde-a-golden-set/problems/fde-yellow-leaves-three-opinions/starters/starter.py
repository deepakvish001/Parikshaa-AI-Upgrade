import json


def settle(question, experts, senior):
    # TODO: the first rule that gives a label wins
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
