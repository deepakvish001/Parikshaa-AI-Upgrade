import json


def export_for(card, stores, staff_only):
    # TODO: everything of this person, and nothing of anybody else
    return {"patients": [], "reports": [], "bills": [], "messages": [], "by_hand": []}


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        print(json.dumps(export_for(c["card"], c["stores"], set(c["staff_only"])), sort_keys=True))


main()
