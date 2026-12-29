import json


def minutes(text):
    return int(text[:2]) * 60 + int(text[3:])


def bill(sessions, change):
    # The first rule, as it works today. Now add the second sentence.
    out = {}
    for s in sessions:
        length = minutes(s["to"]) - minutes(s["from"])
        quarters = (length + 14) // 15
        out[s["id"]] = (2 * quarters * s["rate"] + 4) // 8
    return out


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(bill(case["sessions"], case["change"]), sort_keys=True))


main()
