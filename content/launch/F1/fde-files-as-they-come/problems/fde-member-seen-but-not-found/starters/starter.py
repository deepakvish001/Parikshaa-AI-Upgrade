import json


def load_members(text):
    members = {}
    for line in text.strip().split("\n"):
        if line.strip() == "":
            continue
        code, name = line.split(",", 1)
        members[code.strip()] = " ".join(name.split())
    return members


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        members = load_members(case["text"])
        found = [members.get(code) for code in case["typed"]]
        print(json.dumps({"members": members, "found": found}, sort_keys=True))


main()
