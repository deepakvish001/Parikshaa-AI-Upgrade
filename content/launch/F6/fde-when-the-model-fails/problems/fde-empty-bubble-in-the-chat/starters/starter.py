import json


def sort_reply(reply, phrases):
    # TODO: person, again or show?
    return {"do": "show", "text": reply.get("text")}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps([sort_reply(r, case["phrases"]) for r in case["replies"]], sort_keys=True))


main()
