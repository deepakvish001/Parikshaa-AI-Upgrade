import json


def load_members(text):
    members = {}
    for line in text.split("\n"):
        if line.strip(" \t\u00a0\u202f\ufeff\u200b") == "":
            continue
        code, name = [" ".join(part.split()).replace("\ufeff", "").replace("\u200b", "") for part in line.split(",", 1)]
        members[code] = name
    return members


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        members = load_members(case["text"])
        found = [members.get(code) for code in case["typed"]]
        print(json.dumps({"members": members, "found": found}, sort_keys=True))


main()
