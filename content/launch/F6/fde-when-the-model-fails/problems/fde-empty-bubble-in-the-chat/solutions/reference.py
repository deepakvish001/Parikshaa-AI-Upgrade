import json


def sort_reply(reply, phrases):
    if reply["stop"] == "refused":
        return {"do": "person"}
    text = reply.get("text") or ""
    if not any(c.isalnum() for c in text):
        return {"do": "again"}
    text = text.strip()
    look = text.lower().replace("\u2019", "'")
    for mark in ".!?\n\r":
        look = look.split(mark)[0]
    if any(p in look for p in phrases):
        return {"do": "person"}
    return {"do": "show", "text": text}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps([sort_reply(r, case["phrases"]) for r in case["replies"]], sort_keys=True))


main()
